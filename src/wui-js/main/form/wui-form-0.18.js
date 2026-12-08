/*
 * @file wui-form-0.18.js
 * @class WUIForm
 * @version 0.18
 * @author Sergio E. Belmar V. (wuijs.project@gmail.com)
 * @copyright Sergio E. Belmar V. (wuijs.project@gmail.com)
 */

class WUIForm {

	static version = "0.18";
	static #defaults = {
		selector: ".wui-form",
		bodyItems: [],
		footerItems: [],
		fieldsetBackground: true,
		fieldLayout: "stack",
		fieldStyle: "box",
		submit: true,
		onScrolling: null,
		onSubmit: null
	};
	static #icons = {
		"date-opener-open": "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='currentColor'><path d='M8.12 9.29L12 13.17l3.88-3.88a.996.996 0 1 1 1.41 1.41l-4.59 4.59a.996.996 0 0 1-1.41 0L6.7 10.7a.996.996 0 0 1 0-1.41c.39-.38 1.03-.39 1.42 0z'/></svg>",
		"date-opener-close": "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='currentColor'><path d='M8.12 14.71L12 10.83l3.88 3.88a.996.996 0 1 0 1.41-1.41L12.7 8.71a.996.996 0 0 0-1.41 0L6.7 13.3a.996.996 0 0 0 0 1.41c.39.38 1.03.39 1.42 0z'/></svg>",
		"time-opener-open": "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='currentColor'><path d='M8.12 9.29L12 13.17l3.88-3.88a.996.996 0 1 1 1.41 1.41l-4.59 4.59a.996.996 0 0 1-1.41 0L6.7 10.7a.996.996 0 0 1 0-1.41c.39-.38 1.03-.39 1.42 0z'/></svg>",
		"time-opener-close": "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='currentColor'><path d='M8.12 14.71L12 10.83l3.88 3.88a.996.996 0 1 0 1.41-1.41L12.7 8.71a.996.996 0 0 0-1.41 0L6.7 13.3a.996.996 0 0 0 0 1.41c.39.38 1.03.39 1.42 0z'/></svg>",
		"select-opener-open": "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='currentColor'><path d='M8.12 9.29L12 13.17l3.88-3.88a.996.996 0 1 1 1.41 1.41l-4.59 4.59a.996.996 0 0 1-1.41 0L6.7 10.7a.996.996 0 0 1 0-1.41c.39-.38 1.03-.39 1.42 0z'/></svg>",
		"select-opener-close": "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='currentColor'><path d='M8.12 14.71L12 10.83l3.88 3.88a.996.996 0 1 0 1.41-1.41L12.7 8.71a.996.996 0 0 0-1.41 0L6.7 13.3a.996.996 0 0 0 0 1.41c.39.38 1.03.39 1.42 0z'/></svg>"
	};

	#properties = {};
	#htmlElement;
	#htmlElements = {
		form: null,
		header: null,
		body: null,
		footer: null
	};
	#colorScheme;
	#colorSchemeCleanup;
	#fieldLayoutCleanup;

	constructor(properties = {}) {
		const defaults = structuredClone(WUIForm.#defaults);
		Object.entries(defaults).forEach(([name, value]) => {
			this[name] = name in properties ? properties[name] : value;
		});
		this.#loadV016Properties(properties);
		this.#colorScheme = null;
		this.#initHtml();
	}

	get selector() {
		return this.#properties.selector;
	}

	get bodyItems() {
		return this.#properties.bodyItems;
	}

	get footerItems() {
		return this.#properties.footerItems;
	}

	get fieldsetBackground() {
		return this.#properties.fieldsetBackground;
	}

	get fieldLayout() {
		return this.#properties.fieldLayout;
	}

	get fieldStyle() {
		return this.#properties.fieldStyle;
	}

	get submit() {
		return this.#properties.submit;
	}

	get onScrolling() {
		return this.#properties.onScrolling;
	}

	get onSubmit() {
		return this.#properties.onSubmit;
	}

	set selector(value) {
		if (typeof (value) === "string" && value !== "") {
			this.#properties.selector = value;
		}
	}

	set bodyItems(value) {
		if (Array.isArray(value)) {
			this.#properties.bodyItems = value;
		}
	}

	set footerItems(value) {
		if (Array.isArray(value)) {
			this.#properties.footerItems = value;
		}
	}

	set fieldsetBackground(value) {
		if (typeof (value) === "boolean") {
			this.#properties.fieldsetBackground = value;
		}
	}

	set fieldLayout(value) {
		if (typeof (value) === "string" && value.match(/^(stack|inline|auto)$/i)) {
			this.#properties.fieldLayout = value.toLowerCase();
		}
	}

	set fieldStyle(value) {
		if (typeof (value) === "string" && value.match(/^(box|line)$/i)) {
			this.#properties.fieldStyle = value.toLowerCase();
		}
	}

	set submit(value) {
		if (typeof (value) === "boolean") {
			this.#properties.submit = value;
		}
	}

	set onScrolling(value) {
		if (typeof (value) === "function" || value === null) {
			this.#properties.onScrolling = value;
		}
	}

	set onSubmit(value) {
		if (typeof (value) === "function" || value === null) {
			this.#properties.onSubmit = value;
		}
	}

	#loadHtml() {
		const sel = this.selector;
		const htmlElement = document.querySelector(sel);
		this.#htmlElement = htmlElement;
		this.#htmlElements = {
			form: htmlElement instanceof HTMLFormElement ? htmlElement : htmlElement instanceof HTMLElement ? htmlElement.querySelector("form") : null,
			header: document.querySelector(sel + " > .header"),
			body: document.querySelector(sel + " > .body"),
			footer: document.querySelector(sel + " > .footer")
		};
	}

	#buildElement(tag, attr = {}) {
		const element = document.createElement(tag);
		if (typeof (attr.id) === "string" && attr.id !== "") {
			element.id = attr.id;
		}
		if (typeof (attr.class) === "string" && attr.class.trim() !== "") {
			element.classList.add(...attr.class.trim().split(/\s+/));
		}
		if (typeof (attr.data) === "object" && !Array.isArray(attr.data) && attr.data !== null) {
			Object.assign(element.dataset, attr.data);
		}
		return element;
	}

	#buildInput(type, attr = {}) {
		const tag = type.match(/^(select|textarea|data)$/) ? type : "input";
		const input = document.createElement(tag);
		if (typeof (attr.inputId) === "string" && attr.inputId !== "") {
			input.id = attr.inputId;
		}
		input.name = attr.name;
		if (type === "select" && Array.isArray(attr.options)) {
			attr.options.forEach(opt => {
				const option = this.#buildOption(opt);
				input.append(option);
			});
		} else if (tag === "input") {
			input.type = type;
			input.value = attr.value ?? "";
			if (type.match(/^(number|date|month|week|time|range)$/)) {
				if (typeof (attr.min) === "string" || typeof (attr.min) === "number") {
					input.min = attr.min;
				}
				if (typeof (attr.max) === "string" || typeof (attr.max) === "number") {
					input.max = attr.max;
				}
			}
		} else if (type === "data") {
			input.value = attr.value ?? "";
		}
		if (typeof (attr.validate) === "boolean" && attr.validate) {
			input.classList.add("validate");
		}
		if (typeof (attr.enabled) === "boolean" && !attr.enabled) {
			if (tag === "data") {
				input.classList.add("disabled");
			} else {
				input.disabled = true;
			}
		}
		if (tag === "textarea" && typeof (attr.resize) === "string") {
			const resizeClasses = { none: "noresize", vertical: "vresize", horizontal: "hresize" };
			const resizeClass = resizeClasses[attr.resize.toLowerCase()];
			if (resizeClass) {
				input.classList.add(resizeClass);
			}
		}
		return input;
	}

	#buildOption(attr = {}) {
		const option = this.#buildElement("option", attr);
		if (typeof (attr.value) === "string" || typeof (attr.value) === "number") {
			option.value = attr.value ?? "";
		}
		if (typeof (attr.selected) === "boolean" && attr.selected) {
			option.selected = true;
		}
		if (typeof (attr.text) === "string") {
			option.textContent = attr.text;
		}
		return option;
	}

	#buildButton(attr = {}) {
		const button = this.#buildElement("button", attr);
		if (typeof (attr.icon) === "object") {
			if (typeof (attr.icon.class) === "string" && attr.icon.class !== "") {
				const icon = document.createElement("div");
				icon.className = attr.icon.class;
				button.append(icon);
			}
		}
		if (typeof (attr.text) === "object") {
			if (typeof (attr.text.class) === "string" && attr.text.class !== "") {
				const text = document.createElement("span");
				text.className = attr.text.class;
				button.append(text);
			}
		} else if (typeof (attr.text) === "string") {
			button.textContent = attr.text;
		}
		return button;
	}

	#buildLink(attr = {}) {
		const link = this.#buildElement("a", attr);
		if (typeof (attr.href) === "string" || typeof (attr.url) === "string") {
			link.href = attr.href || attr.url;
		}
		if (typeof (attr.text) === "string") {
			link.textContent = attr.text;
		}
		if (typeof (attr.target) === "string") {
			link.target = attr.target;
		}
		return link;
	}

	buildHtml({ bodyItems = this.bodyItems, footerItems = this.footerItems } = {}) {
		const htmlElement = this.#htmlElement;
		const htmlElements = this.#htmlElements;
		if (htmlElement instanceof HTMLElement) {
			if (Array.isArray(bodyItems)) {
				if (!htmlElements.body) {
					htmlElements.body = document.createElement("div");
					htmlElements.body.className = "body";
					htmlElement.append(htmlElements.body);
				}
				bodyItems.forEach(set => {
					const fieldset = document.createElement("fieldset");
					if (typeof (set.align) === "string" && set.align.match(/^center$/i)) {
						fieldset.classList.add("center");
					}
					if (typeof (set.background) === "boolean" && !set.background) {
						fieldset.classList.add("transparent");
					}
					set.items.forEach(item => {
						const type = (item.type || "text").toLowerCase();
						const tag = type.match(/^(legend|select|textarea|data|hr|div|p)$/) ? type : type.match(/^(wui-\w+|message)$/) ? "div" : "input";
						if (type.match(/^(legend|hr|div|p|message)$/)) {
							const element = this.#buildElement(tag, item);
							if (type === "message") {
								element.classList.add(type);
							}
							if (typeof (item.text) === "string") {
								element.textContent = item.text;
							}
							fieldset.append(element);
						} else {
							const field = this.#buildElement("div", { class: item.class, data: item.data });
							field.classList.add("field");
							if (typeof (item.mode) === "string" && item.mode.match(/^(inline|stack)$/i)) {
								field.classList.add(item.mode.toLowerCase());
							}
							if (typeof (item.labelWidth) === "string" && item.labelWidth !== "" && !item.labelWidth.match(/^auto$/i)) {
								field.style.setProperty("--wui-form-label-inline-width", item.labelWidth);
							}
							if (typeof (item.align) === "string" && item.align.match(/^(center|right)$/i)) {
								field.classList.add(item.align.toLowerCase());
							}
							if (typeof (item.noborder) === "boolean" && item.noborder) {
								field.classList.add("noborder");
							}
							if (typeof (item.clamp) === "boolean" && item.clamp) {
								field.classList.add("clamp");
							}
							if (typeof (item.autosize) === "boolean" && item.autosize) {
								field.classList.add("autosize");
							}
							if (typeof (item.hidden) === "boolean" && item.hidden) {
								field.classList.add("hidden");
							}
							const leftIcon = item.leftIcon ?? item.icon;
							if (typeof (leftIcon) === "object") {
								const icon = this.#buildElement("div", leftIcon);
								if (typeof (item.enabled) === "boolean" && !item.enabled) {
									icon.classList.add("disabled");
								}
								field.classList.add("lefticon");
								field.append(icon);
							}
							if (typeof (item.label) === "object") {
								const label = this.#buildElement("label", item.label);
								if (typeof (item.label.for) === "string" && item.label.for !== "") {
									label.htmlFor = item.label.for;
								}
								field.append(label);
							} else if (typeof (item.label) === "string") {
								const label = document.createElement("label");
								label.textContent = item.label;
								field.append(label);
							}
							if (tag.match(/^(input|select|data|textarea)$/)) {
								field.append(this.#buildInput(type, item));
							} else if (type.match(/^wui-/i)) {
								const inputTypes = {
									"wui-selectpicker": "select",
									"wui-datepicker": "date",
									"wui-timepicker": "time",
									"wui-colorpicker": "color",
									"wui-switch": "checkbox"
								};
								const inputType = inputTypes[type];
								const wrapper = this.#buildElement("div", item);
								wrapper.className = `${type} ${wrapper.className}`;
								if (inputType) {
									wrapper.append(this.#buildInput(inputType, item));
								}
								field.append(wrapper);
							}
							const rightIcon = item.rightIcon ?? item.iconRight;
							if (typeof (rightIcon) === "object" && rightIcon !== null) {
								const icon = this.#buildElement("div", rightIcon);
								field.classList.add("righticon");
								field.append(icon);
							} else if (typeof (item.validate) === "boolean" && item.validate) {
								const icon = document.createElement("div");
								icon.className = "wui-icon";
								field.classList.add("righticon");
								field.append(icon);
							}
							fieldset.append(field);
						}
					});
					htmlElements.body.append(fieldset);
				});
			}
			if (Array.isArray(footerItems)) {
				if (!htmlElements.footer) {
					htmlElements.footer = document.createElement("div");
					htmlElements.footer.className = "footer";
					htmlElement.append(htmlElements.footer);
				}
				footerItems.forEach(item => {
					const type = (item.type || "button").toLowerCase();
					if (type === "button") {
						const button = this.#buildButton(item);
						htmlElements.footer.append(button);
					} else if (type === "link") {
						const link = this.#buildLink(item);
						htmlElements.footer.append(link);
					}
				});
			}
		}
	}

	#initHtml() {
		this.#loadHtml();
	}

	getElement() {
		return this.#htmlElement;
	}

	getForm() {
		return this.#htmlElements.form;
	}

	getFormData() {
		const { form } = this.#htmlElements;
		return new FormData(form instanceof HTMLFormElement ? form : undefined);
	}

	getHeader() {
		return this.#htmlElements.header;
	}

	getBody() {
		return this.#htmlElements.body;
	}

	getFooter() {
		return this.#htmlElements.footer;
	}

	getField(name, position = 0) {
		return this.#getNode(name, "field", position);
	}

	getIcon(name, position = 0) {
		return this.#getNode(name, "icon", position);
	}

	getRightIcon(name, position = 0) {
		return this.#getNode(name, "righticon", position);
	}

	getLabel(name, position = 0) {
		return this.#getNode(name, "label", position);
	}

	getInput(name, position = 0) {
		const { form } = this.#htmlElements;
		const input = form instanceof HTMLFormElement ? form[name] : null;
		if (name.match(/\[\]$/)) {
			return input instanceof RadioNodeList ? input[position] : position === 0 ? input : null;
		}
		return input;
	}

	getComponent(name, position = 0) {
		return this.#getNode(name, "component", position);
	}

	getData(name, position = 0) {
		return this.#getNode(name, "data", position);
	}

	getText(name, position = 0) {
		const htmlElement = this.#htmlElement;
		return htmlElement instanceof HTMLElement ? htmlElement.querySelectorAll(".text." + name)[position] ?? null : null;
	}

	getValue(name, position = 0) {
		const input = this.getInput(name, position);
		const data = this.getData(name, position);
		return input instanceof HTMLInputElement || input instanceof HTMLSelectElement || input instanceof HTMLTextAreaElement ? input.value : data instanceof HTMLDataElement ? (data.value || data.innerHTML) : "";
	}

	setType(name, type, position = 0) {
		const input = this.getInput(name, position);
		if (input instanceof HTMLInputElement) {
			input.type = type.toLowerCase();
		}
	}

	setValue(name, value, position = 0) {
		const label = this.getLabel(name, position);
		const input = this.getInput(name, position);
		const type = input instanceof HTMLElement && typeof (input.type) !== "undefined" ? input.type.toLowerCase() : "";
		if (label instanceof HTMLLabelElement && type !== "hidden") {
			label.classList.toggle("notempty", !!(value !== "" || type.match(/date|time/)));
		}
		if (input instanceof HTMLInputElement || input instanceof HTMLSelectElement || input instanceof HTMLTextAreaElement) {
			input.value = value;
		}
		return input;
	}

	setData(name, value, position = 0) {
		const label = this.getLabel(name, position);
		const data = this.getData(name, position);
		if (label instanceof HTMLLabelElement) {
			label.classList.toggle("notempty", value !== "");
		}
		if (data instanceof HTMLDataElement) {
			data.value = value instanceof HTMLElement ? value.textContent : value;
			data.innerHTML = value;
		}
		return data;
	}

	setText(name, value, position = 0) {
		const text = this.getText(name, position);
		if (text instanceof HTMLElement) {
			text.innerHTML = value;
		}
		return text;
	}

	setEnabled(name, value, position = 0) {
		const icon = this.getIcon(name, position);
		const input = this.getInput(name, position);
		const data = this.getData(name, position);
		if (icon instanceof HTMLElement) {
			icon.classList.toggle("disabled", !value);
		}
		if (input instanceof HTMLInputElement || input instanceof HTMLSelectElement || input instanceof HTMLTextAreaElement) {
			input.disabled = !value;
		} else if (data instanceof HTMLDataElement) {
			data.classList.toggle("disabled", !value);
		}
	}

	#getNode(name, type, position = 0) {
		const { form } = this.#htmlElements;
		const root = form || this.#htmlElement;
		const input = root instanceof HTMLElement ? root.querySelectorAll(`[name="${name}"]`)[position] : null;
		const field = input instanceof HTMLElement ? input.closest(".field") : null;
		const icons = field instanceof HTMLElement ? field.querySelectorAll(":scope > .icon") : [];
		if (!(field instanceof HTMLElement)) {
			return null;
		}
		switch (type) {
			case "field": return field;
			case "icon": return icons[0] ?? null;
			case "righticon": return icons[icons.length - 1] ?? null;
			case "label": return field.querySelector(":scope > label");
			case "input": return field.querySelector(":scope > input, :scope > select, :scope > textarea, :scope > div > input");
			case "component": return field.querySelector(":scope > .wui-selectpicker, :scope > .wui-datepicker, :scope > .wui-timepicker, :scope > .wui-colorpicker, :scope > .wui-avatarpicker, :scope > .wui-switch, :scope > .wui-intensity");
			case "data": return field.querySelector(":scope > data");
			default: return null;
		}
	}

	#getSrcIcon(input, name) {
		const { form } = this.#htmlElements;
		const element = input || form || this.#htmlElement || document.documentElement;
		const src = getComputedStyle(element).getPropertyValue("--wui-form-" + name + "icon-src");
		return src !== "" && !src.match(/^(none|url\(\))$/) ? src : "url(\"data:image/svg+xml," + WUIForm.#icons[name] + "\")";
	}

	#rafThrottle(fn) {
		let frame;
		return (...params) => {
			if (frame) {
				cancelAnimationFrame(frame);
			}
			frame = requestAnimationFrame(() => {
				fn(...params);
			});
		};
	}

	#setStyle() {
		const htmlElement = this.#htmlElement;
		if (htmlElement instanceof HTMLElement) {
			htmlElement.classList.add(this.fieldStyle + "-fields");
			htmlElement.classList.toggle("transparent-fieldsets", !this.fieldsetBackground);
			this.#fieldLayoutListener(mobile => {
				htmlElement.classList.toggle("inline-fields", this.fieldLayout === "inline" || (this.fieldLayout === "auto" && !mobile));
			});
		}
	}

	init() {
		const htmlElement = this.#htmlElement;
		this.buildHtml();
		this.#setStyle();
		const { form, body } = this.#htmlElements;
		if (form instanceof HTMLFormElement) {
			form.addEventListener("submit", event => {
				if (!this.submit) {
					event.preventDefault();
				}
				if (typeof (this.onSubmit) === "function") {
					this.onSubmit();
				}
			});
		}
		if (htmlElement instanceof HTMLElement) {
			if (body instanceof HTMLElement) {
				htmlElement.dataset.scrollBody = 0;
				if (body.classList.contains("scroll")) {
					["scroll", "touchmove"].forEach(type => {
						body.addEventListener(type, this.#rafThrottle(() => {
							let top = body.scrollTop;
							if (top < 0) {
								top = 0;
							}
							htmlElement.dataset.scrollBody = top;
							if (typeof (this.onScrolling) === "function") {
								this.onScrolling(top);
							}
						}), { passive: true });
					});
				}
			}
			htmlElement.querySelectorAll(".field > label").forEach(label => {
				label.addEventListener("click", () => {
					const field = label.parentNode;
					const input = field.querySelector("input, select, textarea");
					if (input instanceof HTMLInputElement || input instanceof HTMLSelectElement || input instanceof HTMLTextAreaElement) {
						input.focus();
					}
				});
				label.addEventListener("mouseover", () => {
					if (label.scrollHeight > label.clientHeight) {
						label.title = label.textContent.trim();
					} else {
						label.removeAttribute("title");
					}
				});
			});
			htmlElement.querySelectorAll("input, select, textarea, data").forEach(input => {
				const field = input.closest(".field");
				const label = field ? field.querySelector(":scope > label") : null;
				const tag = input.localName.toLowerCase();
				const type = typeof (input.type) !== "undefined" ? input.type.toLowerCase() : "";
				if (tag === "select" || type.match(/^(date|time)$/)) {
					if (!input.parentNode.classList.contains("wui-selectpicker") &&
						!input.parentNode.classList.contains("wui-datepicker") &&
						!input.parentNode.classList.contains("wui-timepicker")
					) {
						const opener = document.createElement("div");
						opener.className = "opener";
						opener.style.maskImage = this.#getSrcIcon(input, type.replace(/-(one|multiple)/, "") + "-opener-open");
						input.after(opener);
					}
					["mouseover", "mouseout", "focus", "blur"].forEach(eventName => {
						input.addEventListener(eventName, () => {
							if (label instanceof HTMLLabelElement) {
								label.classList.toggle("notempty", !!(input.value !== "" || type.match(/date|time/) || eventName.match(/mouseover|focus/)));
							}
							if (eventName === "focus") {
								const event = new MouseEvent("mousedown");
								input.dispatchEvent(event);
							}
						});
					});
				} else if (tag === "textarea" && field instanceof HTMLElement && field.classList.contains("autosize")) {
					const resize = () => {
						this.autosize(input.name);
					}
					input.addEventListener("change", resize);
					["cut", "paste", "drop", "keydown"].forEach(name => {
						input.addEventListener(name, () => {
							window.setTimeout(resize, 0);
						});
					});
					if (input.value !== "") {
						resize();
					}
				}
				if (label instanceof HTMLLabelElement) {
					if (tag === "data" || type.match(/^(date|time|range)$/)) {
						label.classList.add("fixed");
					}
					if (input.value !== "" || type.match(/date|time/)) {
						label.classList.add("notempty");
					}
					input.addEventListener("change", () => {
						label.classList.toggle("notempty", !!(input.value !== "" || type.match(/date|time/)));
					});
				}
			});
			this.#addColorSchemeObserver(() => {
				htmlElement.querySelectorAll("input, select").forEach(input => {
					const tag = input.localName.toLowerCase();
					const type = typeof (input.type) !== "undefined" ? input.type.toLowerCase() : "";
					if (tag === "select" || type.match(/^(date|time)$/)) {
						input.style.maskImage = this.#getSrcIcon(input, (type || tag) + "-opener-open");
					}
				});
			});
		}
	}

	reset() {
		const htmlElement = this.#htmlElement;
		const { form } = this.#htmlElements;
		if (form instanceof HTMLFormElement) {
			form.reset();
		}
		if (htmlElement instanceof HTMLElement) {
			htmlElement.querySelectorAll("input, select, textarea").forEach(input => {
				const field = input.closest(".field");
				const label = field instanceof HTMLElement ? field.querySelector(":scope > label") : null;
				if (field instanceof HTMLElement) {
					field.classList.remove("invalid");
				}
				if (label instanceof HTMLLabelElement) {
					label.classList.remove("notempty");
				}
				input.value = "";
			});
		}
	}

	focus(name, position = 0) {
		const input = this.getInput(name, position);
		if (input instanceof HTMLElement) {
			input.focus();
		}
	}

	blur(name, position = 0) {
		const input = this.getInput(name, position);
		if (input instanceof HTMLElement) {
			input.blur();
		}
	}

	closeKeyboard() {
		if (document.activeElement instanceof HTMLElement) {
			document.activeElement.blur();
		}
	}

	change(name, position = 0) {
		const input = this.getInput(name, position);
		if (input instanceof HTMLElement) {
			const event = new Event("change");
			input.dispatchEvent(event);
		}
	}

	autosize(name, position = 0) {
		const input = this.getInput(name, position);
		if (input instanceof HTMLTextAreaElement) {
			input.style.height = "auto";
			input.style.height = input.scrollHeight + "px";
		}
	}

	#fieldLayoutListener(callback) {
		const mediaQuery = window.matchMedia("(max-width: 767px)");
		const listener = () => {
			callback(mediaQuery.matches);
		};
		if (typeof (this.#fieldLayoutCleanup) === "function") {
			this.#fieldLayoutCleanup();
		}
		mediaQuery.addEventListener("change", listener);
		this.#fieldLayoutCleanup = () => {
			mediaQuery.removeEventListener("change", listener);
		};
		listener();
	}

	#addColorSchemeObserver(callback) {
		const observer = new MutationObserver(() => {
			const colorScheme = getComputedStyle(document.documentElement).getPropertyValue("color-scheme").trim();
			if (this.#colorScheme !== colorScheme) {
				this.#colorScheme = colorScheme;
				callback();
			}
		});
		observer.observe(document.documentElement, {
			attributes: true,
			attributeFilter: ["style", "class"],
			subtree: false
		});
		const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
		mediaQuery.addEventListener("change", callback);
		this.#colorSchemeCleanup = () => {
			observer.disconnect();
			mediaQuery.removeEventListener("change", callback);
		};
	}

	destroy() {
		const htmlElement = this.#htmlElement;
		if (typeof (this.#colorSchemeCleanup) === "function") {
			this.#colorSchemeCleanup();
			this.#colorSchemeCleanup = undefined;
		}
		if (typeof (this.#fieldLayoutCleanup) === "function") {
			this.#fieldLayoutCleanup();
			this.#fieldLayoutCleanup = undefined;
		}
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
		this.#colorScheme = undefined;
	}

	/* compatibility: v0.16 */

	#loadV016Properties(properties) {
		if ("fieldMode" in properties && !("fieldLayout" in properties)) {
			this.fieldLayout = properties.fieldMode;
		}
	}

	get fieldMode() {
		return this.fieldLayout;
	}

	set fieldMode(value) {
		this.fieldLayout = value;
	}
}

/*
HTML output:
<form name="form" class="wui-form (box-fields|line-fields)">
	<input type="hidden" name="hidden">
	<div class="header">Header</div>
	<div class="body[ scroll|scroll-x|scroll-y]">
		<fieldset>
			<legend>Fieldset</legend>
			<div class="field lefticon">
				<div class="icon"></div>
				<label>Text</label>
				<input type="text" name="text">
			</div>
			<div class="field lefticon">
				<div class="icon"></div>
				<label>Select</label>
				<select name="select">
					<option value="value1">value 1</option>
					[...]
				</select>
			</div>
			<div class="field lefticon">
				<div class="icon"></div>
				<label>Date</label>
				<input type="date" name="date">
			</div>
			<div class="field lefticon">
				<div class="icon"></div>
				<label>Time</label>
				<input type="time" name="time">
			</div>
			<div class="field lefticon inline noborder">
				<div class="icon"></div>
				<label>Color</label>
				<input type="color" name="color">
			</div>
			<div class="field lefticon noborder">
				<div class="icon"></div>
				<label>Range</label>
				<input type="range" name="range">
			</div>
			<div class="field lefticon [autosize]">
				<div class="icon"></div>
				<label>Text area</label>
				<textarea name="textarea" class="[noresize|vresize|hresize]"></textarea>
			</div>
			<div class="field lefticon inline noborder">
				<div class="icon"></div>
				<label for="checkbox" class="pointer">Checkbox</label>
				<input id="checkbox" type="checkbox" name="checkbox" value="1">
			</div>
			<div class="field lefticon">
				<div class="icon"></div>
				<label>Data</label>
				<data name="name" value=""></data>
			</div>
			<div class="text name [disabled|center]">
				[<p></p>]
			</div>
			<div class="message [highlight|center]">
				[<p></p>]
			</div>
		</fieldset>
		<div class="outertext [center]">
			[<p></p>]
		</div>
		<fieldset>
			<legend>WUI Inputs Fieldset</legend>
			<div class="field lefticon">
				<div class="icon"></div>
				<label>WUI Selectpicker</label>
				<div class="wui-selectpicker">
					<select name="wuiSelect">
						<option value="value1">value 1</option>
						[...]
					</select>
				</div>
			</div>
			<div class="field lefticon">
				<div class="icon"></div>
				<label>WUI Datepicker</label>
				<div class="wui-datepicker"><input type="date" name="wuiDate" value=""></div>
			</div>
			<div class="field lefticon">
				<div class="icon"></div>
				<label>WUI Timepicker</label>
				<div class="wui-timepicker"><input type="time" name="wuiTime" value=""></div>
			</div>
			<div class="field lefticon inline noborder">
				<div class="icon"></div>
				<label>WUI Colorpicker</label>
				<div class="wui-colorpicker"><input type="color" name="wuiColor" value=""></div>
			</div>
			<div class="field lefticon inline noborder">
				<div class="icon"></div>
				<label for="wuiSwitch">WUI Switch</label>
				<div class="wui-switch"><input id="wuiSwitch" type="checkbox" name="wuiSwitch" value="1"></div>
			</div>
		</fieldset>
	</div>
	<div class="footer">
		<button class="wui-button cancel">cancel</button>
		<button class="wui-button submit">submit</button>
	</div>
</form>
*/