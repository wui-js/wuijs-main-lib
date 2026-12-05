/*
 * @file wui-menubar-0.12.js
 * @class WUIMenubar
 * @version 0.12
 * @author Sergio E. Belmar V. (wuijs.project@gmail.com)
 * @copyright Sergio E. Belmar V. (wuijs.project@gmail.com)
 */

class WUIMenubar {

	static version = "0.12";
	static #defaults = {
		selector: ".wui-menubar",
		centered: true,
		compacted: false,
		barMode: "collapsed",
		submenuMode: "panel",
		submenuReselect: false,
		autoSeparation: false,
		nowrapTooltips: false,
		options: [],
		onClick: null,
		onSelect: null,
		onOpen: null
	};
	static #icons = {
		"opener-open": "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='currentColor'><path d='M9.29 15.88L13.17 12L9.29 8.12a.996.996 0 1 1 1.41-1.41l4.59 4.59c.39.39.39 1.02 0 1.41L10.7 17.3a.996.996 0 0 1-1.41 0c-.38-.39-.39-1.03 0-1.42z'/></svg>",
		"close": "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16' fill='currentColor'><path d='M2.146 2.854a.5.5 0 1 1 .708-.708L8 7.293l5.146-5.147a.5.5 0 0 1 .708.708L8.707 8l5.147 5.146a.5.5 0 0 1-.708.708L8 8.707l-5.146 5.147a.5.5 0 0 1-.708-.708L7.293 8 2.146 2.854Z'/></svg>",
		"submenu-opener-open": "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='currentColor'><path d='M8.12 9.29L12 13.17l3.88-3.88a.996.996 0 1 1 1.41 1.41l-4.59 4.59a.996.996 0 0 1-1.41 0L6.7 10.7a.996.996 0 0 1 0-1.41c.39-.38 1.03-.39 1.42 0z'/></svg>",
		"submenu-opener-close": "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='currentColor'><path d='M8.12 14.71L12 10.83l3.88 3.88a.996.996 0 1 0 1.41-1.41L12.7 8.71a.996.996 0 0 0-1.41 0L6.7 13.3a.996.996 0 0 0 0 1.41c.39.38 1.03.39 1.42 0z'/></svg>"
	};

	#properties = {};
	#htmlElement;
	#htmlElements = {
		bar: null,
		barMain: null,
		submenu: null,
		submenuHeader: null,
		submenuMain: null,
		close: null
	};
	#options;

	constructor(properties = {}) {
		const defaults = structuredClone(WUIMenubar.#defaults);
		Object.entries(defaults).forEach(([name, value]) => {
			this[name] = name in properties ? properties[name] : value;
		});
		this.#loadV011Properties(properties);
		this.#options = null;
		this.#initHtml();
	}

	get selector() {
		return this.#properties.selector;
	}

	get centered() {
		return this.#properties.centered;
	}

	get compacted() {
		return this.#properties.compacted;
	}

	get barMode() {
		return this.#properties.barMode;
	}

	get submenuMode() {
		return this.#properties.submenuMode;
	}

	get submenuReselect() {
		return this.#properties.submenuReselect;
	}

	get autoSeparation() {
		return this.#properties.autoSeparation;
	}

	get nowrapTooltips() {
		return this.#properties.nowrapTooltips;
	}

	get options() {
		return this.#properties.options;
	}

	get onClick() {
		return this.#properties.onClick;
	}

	get onSelect() {
		return this.#properties.onSelect;
	}

	get onOpen() {
		return this.#properties.onOpen;
	}

	set selector(value) {
		if (typeof (value) === "string" && value !== "") {
			this.#properties.selector = value;
			this.#htmlElement = document.querySelector(value);
		}
	}

	set centered(value) {
		if (typeof (value) === "boolean") {
			this.#properties.centered = value;
		}
	}

	set compacted(value) {
		if (typeof (value) === "boolean") {
			this.#properties.compacted = value;
		}
	}

	set barMode(value) {
		if (typeof (value) === "string" && /^(collapsed|expanded|autoexpand)$/.test(value)) {
			this.#properties.barMode = value;
		}
	}

	set submenuMode(value) {
		if (typeof (value) === "string" && /^(panel|inner|quickpanel|smallpanel)$/.test(value)) {
			this.#properties.submenuMode = value;
		}
	}

	set submenuReselect(value) {
		if (typeof (value) === "boolean") {
			this.#properties.submenuReselect = value;
		}
	}

	set autoSeparation(value) {
		if (typeof (value) === "boolean") {
			this.#properties.autoSeparation = value;
		}
	}

	set nowrapTooltips(value) {
		if (typeof (value) === "boolean") {
			this.#properties.nowrapTooltips = value;
		}
	}

	set options(value) {
		if (Array.isArray(value)) {
			this.#properties.options = value;
		}
	}

	set onClick(value) {
		if (typeof (value) === "function" || value === null) {
			this.#properties.onClick = value;
		}
	}

	set onSelect(value) {
		if (typeof (value) === "function" || value === null) {
			this.#properties.onSelect = value;
		}
	}

	set onOpen(value) {
		if (typeof (value) === "function" || value === null) {
			this.#properties.onOpen = value;
		}
	}

	#loadHtml() {
		const sel = this.selector;
		this.#htmlElement = document.querySelector(sel);
		this.#htmlElements = {
			bar: document.querySelector(sel + " > .bar"),
			barMain: document.querySelector(sel + " > .bar > .main"),
			submenu: document.querySelector(sel + " > .submenu"),
			submenuHeader: document.querySelector(sel + " > .submenu > .header"),
			submenuMain: document.querySelector(sel + " > .submenu > .main")
		};
	}

	#buildHtml() {
		if (this.#htmlElement instanceof HTMLDivElement) {
			this.#htmlElements.bar = document.createElement("div");
			this.#htmlElements.barMain = document.createElement("div");
			this.#htmlElements.submenu = document.createElement("div");
			this.#htmlElements.submenuHeader = document.createElement("div");
			this.#htmlElements.submenuMain = document.createElement("div");
		}
	}

	#initHtml() {
		this.#loadHtml();
		this.#buildHtml();
	}

	getElement() {
		return this.#htmlElement;
	}

	getSubmenu() {
		return this.#htmlElements.submenu;
	}

	getOption(id = "") {
		return (this.#options.find(options => options.id === id) || null);
	}

	#getSrcIcon(name) {
		const element = this.#htmlElement || document.documentElement;
		const src = getComputedStyle(element).getPropertyValue("--wui-menubar-" + name + "icon-src");
		return src !== "" && !src.match(/^(none|url\(\))$/) ? src : "url(\"data:image/svg+xml," + WUIMenubar.#icons[name] + "\")";
	}

	#getPosition(options) {
		return ["top", "bottom"].includes(options.position) ? options.position : "center";
	}

	#hasChildren(option) {
		return Array.isArray(option.options) && option.options.length > 0;
	}

	#getNode(selector) {
		const { submenu } = this.#htmlElements;
		return (submenu.classList.contains("opened") ? submenu.querySelector(selector) : null) || this.#htmlElement.querySelector(selector);
	}

	setPhoto(id = "", src = "") {
		if (id !== "") {
			const photo = this.#htmlElement.querySelector(`[data-id='${id}'].button > .photo`);
			const option = this.getOption(id);
			if (option instanceof Object) {
				option.photoImage = src;
			}
			if (photo instanceof HTMLElement) {
				photo.style.backgroundImage = "url(" + src + ")";
			}
		}
	}

	setBubble(id = "", number = 0) {
		if (id !== "") {
			const bubble = this.#htmlElement.querySelector(`[data-id='${id}'].button > .bubble`);
			const option = this.getOption(id);
			if (option instanceof Object) {
				option.bubbleNumber = number;
			}
			if (bubble instanceof HTMLElement) {
				bubble.textContent = number;
				bubble.classList.toggle("hidden", !(number > 0));
			}
		}
	}

	#isCollapsible(option) {
		return option.parentId !== "" || this.submenuMode === "inner";
	}

	#isCompactPanel() {
		return /^(quickpanel|smallpanel)$/.test(this.submenuMode) && window.matchMedia("(min-width: 768px)").matches;
	}

	init() {
		const htmlElement = this.#htmlElement;
		this.#options = [];
		if (htmlElement instanceof HTMLElement) {
			const { bar, barMain, submenu, submenuHeader, submenuMain } = this.#htmlElements;
			const close = document.createElement("div");
			htmlElement.append(bar);
			htmlElement.append(submenu);
			htmlElement.classList.toggle("centered", this.centered);
			htmlElement.classList.toggle("compacted", this.compacted);
			htmlElement.classList.toggle("expanded", this.barMode === "expanded");
			htmlElement.classList.toggle("autoexpand", this.barMode === "autoexpand");
			htmlElement.classList.toggle("inner-submenu", this.submenuMode === "inner");
			htmlElement.classList.toggle("quickpanel-submenu", this.submenuMode === "quickpanel");
			htmlElement.classList.toggle("smallpanel-submenu", this.submenuMode === "smallpanel");
			bar.className = "bar";
			bar.append(barMain);
			barMain.className = "main";
			this.#refreshBar();
			submenu.className = "submenu";
			submenu.append(submenuHeader);
			submenu.append(submenuMain);
			submenuHeader.className = "header";
			submenuMain.className = "main";
			close.className = "close";
			close.style.maskImage = this.#getSrcIcon("close");
			close.addEventListener("click", () => {
				this.close();
			});
			htmlElement.addEventListener("pointerleave", event => {
				if (event.pointerType === "mouse" && this.#isCompactPanel()) {
					this.close();
				}
			});
			submenuHeader.append(close);
			this.#htmlElements.close = close;
			this.#loadOptions(this.options);
			this.options.forEach(option => {
				this.#addButton(option);
			});
		}
	}

	#loadOptions(options, parentId = "") {
		for (const option of options) {
			option.parentId = parentId;
			this.#options.push(option);
			if (Array.isArray(option.options) && option.options.length > 0) {
				this.#loadOptions(option.options, option.id);
			}
		}
	}

	addOption(option, parentId = null) {
		if (option instanceof Object) {
			if (parentId) {
				const parent = this.getOption(parentId);
				if (parent instanceof Object) {
					parent.options = Array.isArray(parent.options) ? parent.options : [];
					parent.options.push(option);
					this.#loadOptions([option], parentId);
					if (this.submenuMode === "inner") {
						const { barMain } = this.#htmlElements;
						let root = parent;
						while (root.parentId !== "") {
							root = this.getOption(root.parentId);
						}
						const [button, group] = barMain.querySelectorAll(`:scope > :is(.button, .group)[data-id='${root.id}']`);
						if (button instanceof HTMLElement) {
							if (group instanceof HTMLElement) {
								group.remove();
							}
							this.#addButton(root, button);
						}
					}
				}
			} else {
				this.options.push(option);
				this.#loadOptions([option]);
				this.#addButton(option);
				this.#refreshBar();
			}
		}
	}

	#addButton(option, target = null) {
		const { barMain } = this.#htmlElements;
		const position = this.#getPosition(option);
		const nodes = this.submenuMode === "inner" ? this.#buildNodes([option]) : [this.#buildButton(option)];
		nodes.forEach(node => {
			node.classList.add(position);
		});
		nodes[0].classList.toggle("hidden-mobile", option.mobile === false);
		if (target instanceof HTMLElement) {
			target.replaceWith(...nodes);
		} else {
			barMain.append(...nodes);
		}
	}

	#buildNodes(options) {
		return options.flatMap(option => {
			const button = this.#buildButton(option);
			return this.#hasChildren(option) ? [button, this.#buildGroup(option)] : [button];
		});
	}

	#buildButton(option) {
		const button = document.createElement("div");
		const icon = document.createElement(option.iconImage ? "img" : "div");
		const photo = document.createElement("div");
		const text = document.createElement("div");
		const tooltip = document.createElement("div");
		const bubble = document.createElement("div");
		if (option.iconImage) {
			icon.src = option.iconImage;
		} else {
			icon.className = "icon";
			(option.iconClass || "").split(/\s+/).filter(name => name !== "").forEach(name => {
				icon.classList.add(name);
			});
		}
		text.innerHTML = option.label || "";
		text.className = "text";
		tooltip.className = "tooltip" + (!option.label || (typeof (option.tooltipable) === "boolean" && !option.tooltipable) ? " hidden" : "") + (this.nowrapTooltips ? " nowrap" : "");
		tooltip.innerHTML = option.label || "";
		bubble.className = "bubble hidden";
		bubble.innerText = 0;
		button.append(icon);
		if (typeof (option.photoImage) === "string") {
			photo.className = "photo";
			photo.style.backgroundImage = "url(" + option.photoImage + ")";
			button.append(photo);
		}
		button.append(text);
		button.append(tooltip);
		button.append(bubble);
		button.dataset.id = option.id;
		button.className = "button" + (typeof (option.hoverable) === "undefined" || option.hoverable ? " hoverable" : "") + (option.selected ? " selected" : "") + (option.enabled === false ? " disabled" : "") + (option.separator === true ? " separator" : "");
		if (this.#hasChildren(option)) {
			const opener = document.createElement("div");
			opener.className = "opener";
			opener.style.maskImage = this.#getSrcIcon(this.#isCollapsible(option) ? "submenu-opener-open" : "opener-open");
			button.append(opener);
		}
		button.addEventListener("click", () => {
			if (!button.classList.contains("disabled")) {
				this.selectOption(option.id);
			}
		});
		button.addEventListener("pointerenter", event => {
			if (option.parentId === "" && event.pointerType === "mouse" && this.submenuMode === "quickpanel" && this.#isCompactPanel() && !button.classList.contains("disabled")) {
				if (this.#hasChildren(option)) {
					this.#open(option.id);
				} else {
					this.close();
				}
			}
		});
		if (typeof (option.selected) === "boolean" && option.selected) {
			this.selectOption(option.id);
		}
		return button;
	}

	#buildGroup(option) {
		const group = document.createElement("div");
		group.className = "group";
		group.dataset.id = option.id;
		group.append(...this.#buildNodes(option.options));
		return group;
	}

	#refreshBar() {
		const { barMain } = this.#htmlElements;
		const positions = this.options.map(options => this.#getPosition(options));
		const count = position => positions.filter(value => value === position).length;
		const separations = {
			top: this.autoSeparation && count("top") > 0 && count("center") + count("bottom") > 0,
			bottom: this.autoSeparation && count("center") > 0 && count("bottom") > 0
		};
		Object.entries(separations).forEach(([position, visible]) => {
			const separation = barMain.querySelector(`:scope > .separation.${position}`);
			if (visible && separation === null) {
				const element = document.createElement("div");
				element.className = `separation ${position}`;
				barMain.append(element);
			} else if (!visible && separation !== null) {
				separation.remove();
			}
		});
		barMain.style.display = this.options.length === 0 ? "none" : "";
	}

	removeOption(id) {
		const htmlElement = this.#htmlElement;
		this.#removeOptions(id, this.options);
		this.#options = [];
		this.#loadOptions(this.options);
		if (htmlElement instanceof HTMLElement) {
			htmlElement.querySelectorAll(`:is(.button, .group)[data-id="${id}"]`).forEach(node => node.remove());
			this.#refreshBar();
		}
	}

	#removeOptions(id, options) {
		for (let i = options.length - 1; i >= 0; i--) {
			if (options[i].id === id) {
				options.splice(i, 1);
			} else if (Array.isArray(options[i].options)) {
				this.#removeOptions(id, options[i].options);
			}
		}
	}

	selectOption(id = "", selected = true, runCallback = true) {
		if (id !== "") {
			const option = this.getOption(id);
			if (!(option instanceof Object)) return;
			const parentId = option.parentId;
			const hasChildren = this.#hasChildren(option);
			const button = this.#getNode(`[data-id='${id}'].button`);
			if (hasChildren && this.#isCollapsible(option) && (parentId !== "" || window.matchMedia("(min-width: 768px)").matches)) {
				const group = this.#getNode(`[data-id='${id}'].group`);
				if (button instanceof HTMLElement && group instanceof HTMLElement && !button.classList.contains("disabled")) {
					const opener = button.querySelector(":scope > .opener");
					group.classList.toggle("opened");
					if (opener instanceof HTMLElement) {
						opener.style.maskImage = this.#getSrcIcon("submenu-opener-" + (group.classList.contains("opened") ? "close" : "open"));
					}
				}
				return;
			}
			const prevSelected = option.selected;
			if (selected && typeof (option.radio) === "boolean" && !option.radio) {
				selected = !prevSelected;
			}
			option.selected = selected;
			if (button instanceof HTMLElement && !button.classList.contains("disabled")) {
				this.close();
				if (selected) {
					if (typeof (option.radio) === "boolean" && !option.radio) {
						button.classList.toggle("selected", !prevSelected);
					} else if (typeof (option.selectable) === "undefined" || option.selectable) {
						this.#options.filter(opt => opt.id !== id && opt.id !== parentId && opt.parentId !== id).forEach(opt => {
							const btn = this.#getNode(`[data-id='${opt.id}'].button`);
							if (btn instanceof HTMLElement && !btn.classList.contains("disabled")) {
								btn.classList.remove("selected");
								this.getOption(opt.id).selected = false;
							}
						});
						button.classList.add("selected");
						if (hasChildren && (!this.submenuReselect || prevSelected || (this.submenuMode === "quickpanel" && this.#isCompactPanel()))) {
							this.#open(option.id);
						}
					}
				} else {
					button.classList.remove("selected");
				}
				if (runCallback) {
					const optionData = JSON.parse(JSON.stringify(option));
					if (option.onClick && typeof (option.onClick) === "function") {
						option.onClick(id, option.enabled ?? true, optionData);
					} else if (this.onClick && typeof (this.onClick) === "function") {
						this.onClick(id, option.enabled ?? true, optionData);
					}
					if (selected && (typeof (option.selectable) === "undefined" || option.selectable) && this.onSelect && typeof (this.onSelect) === "function") {
						this.onSelect(id, option.enabled ?? true, optionData);
					}
				}
			}
		}
	}

	enableOption(id = "", enabled = true) {
		if (id !== "") {
			const button = this.#htmlElement.querySelector(`[data-id='${id}'].button`);
			const option = this.getOption(id);
			if (option instanceof Object) {
				option.enabled = enabled;
			}
			if (button instanceof HTMLElement) {
				button.classList.toggle("disabled", !enabled);
			}
		}
	}

	#open(id) {
		const htmlElement = this.#htmlElement;
		const { submenu, submenuMain } = this.#htmlElements;
		const option = this.getOption(id);
		const options = option instanceof Object ? option.options || [] : [];
		submenuMain.innerHTML = "";
		submenuMain.append(...this.#buildNodes(options));
		submenu.classList.add("opened");
		if (this.#isCompactPanel()) {
			const button = this.#getNode(`[data-id='${id}'].button`);
			const top = button.getBoundingClientRect().top - htmlElement.getBoundingClientRect().top;
			submenu.style.setProperty("--submenu-top", Math.max(0, Math.min(top, htmlElement.clientHeight - submenu.offsetHeight)) + "px");
		}
		if (typeof (this.onOpen) === "function") {
			this.onOpen(id);
		}
	}

	close() {
		this.#htmlElements.submenu.classList.remove("opened");
	}

	destroy() {
		const htmlElement = this.#htmlElement;
		if (htmlElement instanceof HTMLElement) {
			Object.entries(this.#htmlElements).forEach(([key, element]) => {
				if (element) {
					element.remove();
				}
				this.#htmlElements[key] = null;
			});
			htmlElement.innerHTML = "";
			htmlElement.remove();
		}
		Object.keys(this.#properties).forEach(name => {
			delete this.#properties[name];
		});
		this.#options = undefined;
	}

	/* compatibility: v0.11 */

	#loadV011Properties(properties) {
		["top", "main", "bottom"].forEach(section => {
			if (section + "Options" in properties && !("options" in properties)) {
				this[section + "Options"] = properties[section + "Options"];
			}
		});
	}

	#getV011Options(position) {
		return this.options.filter(options => this.#getPosition(options) === position);
	}

	#setV011Options(position, value) {
		if (Array.isArray(value)) {
			value.forEach(options => {
				options.position = position;
				if (position !== "center" && typeof (options.mobile) !== "boolean") {
					options.mobile = false;
				}
			});
			this.options = this.options.filter(options => this.#getPosition(options) !== position).concat(value);
		}
	}

	get topOptions() {
		return this.#getV011Options("top");
	}

	get mainOptions() {
		return this.#getV011Options("center");
	}

	get bottomOptions() {
		return this.#getV011Options("bottom");
	}

	set topOptions(value) {
		this.#setV011Options("top", value);
	}

	set mainOptions(value) {
		this.#setV011Options("center", value);
	}

	set bottomOptions(value) {
		this.#setV011Options("bottom", value);
	}
}

/*
HTML output:
<div class="wui-menubar[ centered][ compacted][ expanded|autoexpand][ inner-submenu|quickpanel-submenu|smallpanel-submenu]">
	<div class="bar">
		<div class="main">
			[<div class="separation top"></div>]
			[<div class="separation bottom"></div>]
			<div class="button (top|center|bottom)[ hidden-mobile][ separator]">
				[<div class="icon"></div>|<img>]
				<div class="text"></div>
				<div class="tooltip"></div>
				<div class="bubble"></div>
				[<div class="opener"></div>]
			</div>
			[<div class="group (top|center|bottom)[ opened]" data-id="">
				<div class="button[ separator]">...</div>
				[<div class="group[ opened]" data-id="">...</div>]
				[...]
			</div>]
			[...]
		</div>
	</div>
	<div class="submenu">
		<div class="header">
			<div class="close">
				<div class="icon"></div>
			</div>
		</div>
		<div class="main">
			<div class="button[ separator]">
				[<div class="icon"></div>|<img>]
				<div class="text"></div>
				<div class="tooltip"></div>
				<div class="bubble"></div>
				[<div class="opener"></div>]
			</div>
			[<div class="group[ opened]" data-id="">...</div>]
			[...]
		</div>
	</div>
</div>
 */
