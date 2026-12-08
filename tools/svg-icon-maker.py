#!/usr/bin/env python3
"""Make SVG icons from the WUIIcon CSS file."""

import os
import re
import urllib.parse
import argparse

# Default arguments
DEFAULT_CSS_PATH = "../src/wui-js/main/icon/wui-icon-0.17.css"
DEFAULT_OUT_DIR = "../imgs/icons/"
DEFAULT_ICON_COLOR = "#a2a9b6"
DEFAULT_ICON_SIZE = 24

# Get arguments
parser = argparse.ArgumentParser(
	description="Make SVG icons from WUIIcon CSS file.",
	formatter_class=argparse.ArgumentDefaultsHelpFormatter
)
parser.add_argument("--css", type=str, help="Path to the CSS file.", default=DEFAULT_CSS_PATH)
parser.add_argument("-o", "--out", type=str, help="Output directory for SVG icons.", default=DEFAULT_OUT_DIR)
parser.add_argument("-c", "--color", type=str, help="CSS-compatible color format that will replace the 'currentColor' statement in the SVG code.", default=DEFAULT_ICON_COLOR)
parser.add_argument("-s", "--size", type=int, help="Size (width and height) of the images in the set.", default=DEFAULT_ICON_SIZE)
args = parser.parse_args()

# Create output directory if it doesn't exist
os.makedirs(args.out, exist_ok=True)

# Clean up existing .svg files in the destination directory
for filename in os.listdir(args.out):
	if filename.lower().endswith(".svg"):
		os.remove(os.path.join(args.out, filename))

# Regular expressions
RE_RULE = re.compile(r"([^{}]+)\{(.*?)\}", re.DOTALL | re.MULTILINE)
RE_MASK = re.compile(r"--icon-mask\s*:\s*url\(['\"]?(.*?)['\"]?\)\s*;", re.IGNORECASE)
RE_BG = re.compile(r"background-image\s*:\s*url\(['\"]?(.*?)['\"]?\)\s*;", re.IGNORECASE)
RE_COMMENT = re.compile(r"/\*.*?\*/", re.DOTALL)  # delete comments

# Results table
iconTable = []

# Read CSS and remove comments
with open(args.css, "r", encoding="utf-8") as f:
	cssContent = f.read()

cssContent = re.sub(RE_COMMENT, "", cssContent)

# Search for CSS rules
for selectorsBlock, body in RE_RULE.findall(cssContent):
	selectorsBlock = selectorsBlock.strip()
	body = body.strip()
	selectors = [s.strip() for s in selectorsBlock.split(",") if s.strip().startswith(".wui-icon.")]
	if not selectors:
		continue

	svgData = None

	# Search --icon-mask
	maskMatch = RE_MASK.search(body)
	if maskMatch and maskMatch.group().lower() != "none":
		svgData = maskMatch.group(1)

	# If there is no --icon-mask, try background-image
	if not svgData:
		bgMatch = RE_BG.search(body)
		if bgMatch and bgMatch.group().lower() != "none":
			svgData = bgMatch.group(1)

	if svgData and svgData.startswith("data:image/svg+xml"):
		svgData = svgData.split(",", 1)[1]  # separate metadata

		# Decode only if it appears to be URL-encoded
		if "%" in svgData or "+" in svgData:
			svgData = urllib.parse.unquote(svgData)

		# Extract only the <svg>...</svg> block
		matchSvg = re.search(r"(<svg.*?</svg>)", svgData, re.DOTALL | re.IGNORECASE)
		if not matchSvg:
			continue
		svgData = matchSvg.group(0)

		# Replacing currentColor
		if args.color:
			svgData = svgData.replace("currentColor", args.color)

		# Insert width and height after xmlns and before viewBox
		svgData = re.sub(
			r'(<svg[^>]*\sxmlns=["\'][^"\']+["\'])',
			rf'\1 width="{args.size}" height="{args.size}"',
			svgData,
			count=1
		)

		# Save to table with all style names
		for selector in selectors:
			styleName = selector.replace(".wui-icon.", "")
			iconTable.append((styleName, "<?xml version='1.0' encoding='UTF-8'?>\n" + svgData))
			print(f"Found style: {styleName}")

# Sort table by style name
iconTable.sort(key=lambda x: x[0].lower())

# Print total
total = len(iconTable)
print(f"Total styles found: {total}")

# Save SVGs with counter
for idx, (styleName, svgContent) in enumerate(iconTable, start=1):
	filePath = os.path.join(args.out, f"{styleName}.svg")
	with open(filePath, "w", encoding="utf-8") as f:
		f.write(svgContent)
	print(f"[{idx}/{total}] File created: {filePath}")