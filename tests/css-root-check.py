#!/usr/bin/env python3
"""WUI/JS CSS check: variables of the .root.css files against the .css and .js files."""

import sys, os, re, glob

# ── ANSI colors ───────────────────────────────────────────────────────────────
CYAN   = "\033[96m"
GREEN  = "\033[92m"
RED    = "\033[91m"
YELLOW = "\033[93m"
WHITE  = "\033[1;97m"   # bold bright white  → enabled
DIM    = "\033[2;37m"   # dim normal white   → disabled (clearly muted)
RESET  = "\033[0m"

# ── Paths ─────────────────────────────────────────────────────────────────────
REPO   = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
MAIN   = os.path.join(REPO, "src", "wui-js", "main")
WUI_JS = os.path.join(MAIN, "wui.js")
DOC_EN = os.path.join(REPO, "docs", "README-en.md")
THEME  = os.path.join(os.path.dirname(REPO), "wuijs-plugins-lib", "src", "wui-js", "plugins", "bodytheme")

def getLibVersion():
	if not os.path.isfile(WUI_JS):
		return "?"
	for line in open(WUI_JS, encoding="utf-8"):
		m = re.search(r'const version\s*=\s*"([^"]+)"', line)
		if m:
			return m.group(1)
	return "?"

def getDocOrder():
	"""Return component names in the order they appear in the class table."""
	if not os.path.isfile(DOC_EN):
		return []
	order, seen = [], set()
	for line in open(DOC_EN, encoding="utf-8"):
		m = re.match(r'\|\s*\[?(WUI(\w+))\]?[^|]*\|\s*`[0-9.]+`', line)
		if m:
			comp = m.group(2).lower()
			if comp not in seen:
				seen.add(comp)
				order.append(comp)
	return order

def getCompVersion(comp):
	compDir = os.path.join(MAIN, comp)
	for ext in ("js", "css"):
		files = [f for f in glob.glob(os.path.join(compDir, f"wui-{comp}-*.{ext}"))
			if ".root." not in f]
		if files:
			m = re.search(rf"wui-{comp}-([0-9.]+)\.{ext}$", os.path.basename(files[0]))
			if m:
				return m.group(1)
	return None

def extractVars(content):
	candidates = re.findall(r"--wui-[a-zA-Z0-9][a-zA-Z0-9_-]*[a-zA-Z0-9]", content)
	return set(v for v in candidates if v.count("-") >= 4)

def getAllRootVars():
	"""Return the variables defined in every component .root.css."""
	found = set()
	for path in glob.glob(os.path.join(MAIN, "*", "wui-*.root.css")):
		found |= extractVars(open(path, encoding="utf-8").read())
	return found

def getThemeVars():
	"""Return the variables assigned by WUIPluginBodyTheme (plugin file and theme settings), or None if not found."""
	plugins = glob.glob(os.path.join(THEME, "wuiplugin-bodytheme-*.css"))
	if not plugins:
		return None
	found = set()
	for path in plugins + glob.glob(os.path.join(THEME, "*", "settings-*.css")):
		found |= set(re.findall(r"(--wui-[a-zA-Z0-9_-]+)\s*:", open(path, encoding="utf-8").read()))
	return found

def getCoreCoverage():
	"""
	Compare the variables declared in every .root.css of the WUI/JS libraries (main, views, lab, data, plugins)
	with the ones declared in the bodytheme core (wuiplugin-bodytheme-*.css).
	Returns (root_vars, core_vars, missing, orphan), or None if the core is not found.
	"""
	cores = glob.glob(os.path.join(THEME, "wuiplugin-bodytheme-*.css"))
	if not cores:
		return None
	project = os.path.dirname(REPO)
	roots = {}
	for lib, sub in (("main", "main"), ("views", "views"), ("lab", "lab"), ("data", "data"), ("plugins", "plugins")):
		libDir = os.path.join(project, "wuijs-main-lib" if lib == "main" else f"wuijs-{lib}-lib", "src", "wui-js", sub)
		for path in glob.glob(os.path.join(libDir, "**", "*.root.css"), recursive=True):
			for var in re.findall(r"^\s*(--wui(?:view)?-[a-zA-Z0-9_-]+)\s*:", open(path, encoding="utf-8").read(), re.M):
				roots.setdefault(var, f"{lib}/{os.path.basename(path)}")
	core = set()
	for path in cores:
		core |= set(re.findall(r"^\s*(--wui(?:view)?-[a-zA-Z0-9_-]+)\s*:", open(path, encoding="utf-8").read(), re.M))
	missing = sorted(v for v in roots if v not in core)
	orphan = sorted(v for v in core if v not in roots)
	return roots, core, missing, orphan

ALL_ROOT_VARS = None
THEME_VARS = None

def isBadSpacingName(var):
	"""Return True if a margin/padding variable name does not follow the naming pattern."""
	segments = var.split("-")
	if not any("margin" in seg or "padding" in seg for seg in segments):
		return False
	return not re.fullmatch(r"(?:top|left|right|bottom|horizontal|vertical)?(?:margin|padding)", segments[-1])

def checkComponent(comp, summary=False):
	compDir = os.path.join(MAIN, comp)
	version = getCompVersion(comp)
	if not version:
		if not summary:
			print(f"\n{CYAN}{comp}{RESET}")
			print(f"  version: ?")
			print(f"  [{RED}error{RESET}] no versioned file found in src/wui-js/main/{comp}/")
		return False
	# Locate .root.css
	rootPath = os.path.join(compDir, f"wui-{comp}-{version}.root.css")
	# Load .css and .js content (always needed)
	cssPath = os.path.join(compDir, f"wui-{comp}-{version}.css")
	jsPath  = os.path.join(compDir, f"wui-{comp}-{version}.js")
	cssVars = extractVars(open(cssPath, encoding="utf-8").read()) if os.path.isfile(cssPath) else set()
	jsContent = open(jsPath, encoding="utf-8").read() if os.path.isfile(jsPath) else ""
	jsVars = extractVars(jsContent)
	# Derive icon-src variables from static #icons = { "key": ... }, only when the class
	# registers them as CSS variables (`--wui-<comp>-${name}icon-src`); classes that inline
	# the SVG (WUITree) declare no icon-src variable.
	inIcons = False
	for line in jsContent.splitlines() if "icon-src" in jsContent else []:
		if re.search(r'static\s+#icons\s*=\s*\{', line):
			inIcons = True
			continue
		if inIcons:
			if re.match(r'\s*\};?', line) and line.strip() in ('};', '}'):
				break
			m = re.match(r'\s*"([^"]+)"\s*:', line)
			if m:
				jsVars.add(f"--wui-{comp}-{m.group(1)}icon-src")
	def printVar(var, inRoot, inCss, inJs, forceStatus=None, note=""):
		ok = (inCss or inJs) if forceStatus is None else forceStatus
		if summary and ok:
			return
		fRoot = f"{WHITE}root{RESET}" if inRoot else f"{DIM}root{RESET}"
		fCss  = f"{WHITE}css{RESET}"  if inCss  else f"{DIM}css{RESET}"
		fJs   = f"{WHITE}js{RESET}"   if inJs   else f"{DIM}js{RESET}"
		status = f"{GREEN}pass{RESET}" if ok else f"{RED}fail{RESET}"
		print(f"  [{fRoot} {fCss} {fJs}] [{status}] {CYAN}{var}{RESET}{note}")
	if not os.path.isfile(rootPath):
		allCodeVars = sorted(cssVars | jsVars)
		if not allCodeVars:
			return False
		print(f"\n{CYAN}{comp}{RESET}")
		print(f"  version: {version}")
		print(f"  [{YELLOW}warning{RESET}] wui-{comp}-{version}.root.css not found. listing from .css/.js")
		for var in allCodeVars:
			printVar(var, False, var in cssVars, var in jsVars)
		return True
	rootVarSet = set(extractVars(open(rootPath, encoding="utf-8").read()))
	rootVars = sorted(rootVarSet)
	if not rootVars:
		return False
	rootFails  = [v for v in rootVars if not (v in cssVars or v in jsVars)]
	extra       = sorted((cssVars | jsVars) - rootVarSet)
	ownMissing = [v for v in extra if v.startswith(f"--wui-{comp}-")]
	extRefs    = [v for v in extra if not v.startswith(f"--wui-{comp}-")]
	extFails   = [v for v in extRefs if v not in ALL_ROOT_VARS]
	themeFails = [v for v in rootVars if THEME_VARS is not None and v not in THEME_VARS]
	nameFails  = [v for v in sorted(rootVarSet | cssVars | jsVars) if v.startswith(f"--wui-{comp}-") and isBadSpacingName(v)]
	anyFail = bool(rootFails or ownMissing or extFails or themeFails or nameFails)
	if summary and not anyFail:
		return True
	print(f"\n{CYAN}{comp}{RESET}")
	print(f"  version: {version}")
	# root.css vars vs code
	if not summary or rootFails:
		print(f"  root css vars:")
	for var in rootVars:
		themed = var not in themeFails
		printVar(var, True, var in cssVars, var in jsVars,
			forceStatus=(var in cssVars or var in jsVars) and themed,
			note="" if themed else f" {RED}(not assigned by bodytheme){RESET}")
	# own vars in code NOT in root.css → always fail
	if ownMissing or not summary:
		print(f"  untracked own vars:")
	for var in ownMissing:
		printVar(var, False, var in cssVars, var in jsVars, forceStatus=False)
	# margin/padding naming pattern
	if nameFails:
		print(f"  margin/padding names:")
		for var in nameFails:
			printVar(var, var in rootVarSet, var in cssVars, var in jsVars, forceStatus=False,
				note=f" {RED}(expected (top|left|right|bottom|horizontal|vertical)(margin|padding), or -margin/-padding){RESET}")
	# external component vars referenced in this component's code
	if extRefs and (not summary or extFails):
		print(f"  external vars:")
		for var in extRefs:
			defined = var not in extFails
			printVar(var, False, var in cssVars, var in jsVars, forceStatus=defined,
				note="" if defined else f" {RED}(not defined in any .root.css){RESET}")
	return True

HELP = """
css-root-check.py — WUI/JS CSS root.css Variables Check

Usage:
  python css-root-check.py [options] [component,...]

Arguments:
  component    Component name(s), comma or space separated.
               Use * or omit to check all components.

Options:
  -s, --summary  Show only [fail] results.
  -h, --help     Show this help message.

Examples:
  python css-root-check.py
  python css-root-check.py button
  python css-root-check.py -s
  python css-root-check.py -s button,modal
"""

def main():
	args = sys.argv[1:]
	if "-h" in args or "--help" in args:
		print(HELP)
		sys.exit(0)
	summary = "-s" in args or "--summary" in args
	args = [a for a in args if a not in ("-s", "--summary")]
	raw = " ".join(args).replace(",", " ").split()
	docOrder = getDocOrder()
	allComps = [c for c in docOrder if os.path.isdir(os.path.join(MAIN, c))]
	if not raw or raw == ["*"]:
		selected = allComps
	else:
		orderSet = {c: i for i, c in enumerate(docOrder)}
		valid = [c for c in raw if os.path.isdir(os.path.join(MAIN, c))]
		invalid = [c for c in raw if not os.path.isdir(os.path.join(MAIN, c))]
		for c in invalid:
			print(f"Component not found: '{c}'")
		selected = sorted(valid, key=lambda c: orderSet.get(c, 999))
	global ALL_ROOT_VARS, THEME_VARS
	ALL_ROOT_VARS = getAllRootVars()
	THEME_VARS = getThemeVars()
	libVer = getLibVersion()
	print(f"\nWUI/JS - CSS root check{' [summary]' if summary else ''}")
	print(f"lib version: {libVer}")
	if THEME_VARS is None:
		print(f"[{YELLOW}warning{RESET}] wuijs-plugins-lib not found: bodytheme coverage not checked")
	audited = 0
	for comp in selected:
		result = checkComponent(comp, summary=summary)
		if result is not False:
			audited += 1
	print(f"\n── {audited} component(s) checked ──\n")
	coverage = getCoreCoverage()
	if coverage is not None:
		roots, core, missing, orphan = coverage
		print(f"── bodytheme core: {len(roots)} root var(s) (main, views, lab, data, plugins), {len(core)} core var(s) ──")
		status = f"{GREEN}pass{RESET}" if not missing else f"{RED}fail{RESET}"
		print(f"  [{status}] every .root.css variable is declared in the core")
		for var in missing:
			print(f"         {CYAN}{var}{RESET} ({roots[var]})")
		status = f"{GREEN}pass{RESET}" if not orphan else f"{RED}fail{RESET}"
		print(f"  [{status}] every core variable exists in a .root.css")
		for var in orphan:
			print(f"         {CYAN}{var}{RESET}")
		print()

if __name__ == "__main__":
	main()
