/*
 * @file wui-buttonbar-0.1.js
 * @class WUIButtonbar
 * @version 0.1
 * @author Sergio E. Belmar V. (wuijs.project@gmail.com)
 * @copyright Sergio E. Belmar V. (wuijs.project@gmail.com)
 */

class WUIButtonbar {

	static version = "0.1";
	static #defaults = {
		selector: ".wui-buttonbar",
		buttons: [],
		flat: false,
		join: true,
		radio: true,
		onClick: null,
		onDblClick: null
	};

	#properties = {};
	#htmlElement;
	#buttons;

	constructor(properties = {}) {
		const defaults = structuredClone(WUIButtonbar.#defaults);
		Object.entries(defaults).forEach(([name, value]) => {
			this[name] = name in properties ? properties[name] : value;
		});
		this.#buttons = [];
		this.#initHtml();
	}

	get selector() {
		return this.#properties.selector;
	}

	get buttons() {
		return this.#properties.buttons;
	}

	get flat() {
		return this.#properties.flat;
	}

	get join() {
		return this.#properties.join;
	}

	get radio() {
		return this.#properties.radio;
	}

	get onClick() {
		return this.#properties.onClick;
	}

	get onDblClick() {
		return this.#properties.onDblClick;
	}

	set selector(value) {
		if (typeof (value) === "string" && value !== "") {
			this.#properties.selector = value;
		}
	}

	set buttons(value) {
		if (Array.isArray(value) && value.every(options => typeof (options) === "object" && options !== null)) {
			this.#properties.buttons = value;
		}
	}

	set flat(value) {
		if (typeof (value) === "boolean") {
			this.#properties.flat = value;
			this.#setStyle();
		}
	}

	set join(value) {
		if (typeof (value) === "boolean") {
			this.#properties.join = value;
			this.#setStyle();
		}
	}

	set radio(value) {
		if (typeof (value) === "boolean") {
			this.#properties.radio = value;
		}
	}

	set onClick(value) {
		if (typeof (value) === "function" || value === null) {
			this.#properties.onClick = value;
		}
	}

	set onDblClick(value) {
		if (typeof (value) === "function" || value === null) {
			this.#properties.onDblClick = value;
		}
	}

	#loadHtml() {
		this.#htmlElement = document.querySelector(this.selector);
	}

	#initHtml() {
		this.#loadHtml();
	}

	getElement() {
		return this.#htmlElement;
	}

	getButton(index) {
		return this.#buttons[index] || null;
	}

	getSelected() {
		return this.#buttons.flatMap((button, index) => button.classList.contains("selected") ? [index] : []);
	}

	#setSelected(index, selected) {
		this.#buttons.forEach((button, i) => {
			if (button.classList.contains("selectable")) {
				if (i === index) {
					button.classList.toggle("selected", selected);
				} else if (selected && this.radio) {
					button.classList.remove("selected");
				}
			}
		});
	}

	#setStyle() {
		const htmlElement = this.#htmlElement;
		if (htmlElement instanceof HTMLElement) {
			htmlElement.classList.toggle("flat", this.flat);
			htmlElement.classList.toggle("join", this.join);
		}
	}

	init() {
		const htmlElement = this.#htmlElement;
		if (htmlElement instanceof HTMLElement) {
			htmlElement.innerHTML = "";
			this.#buttons = [];
			this.buttons.forEach((options, index) => {
				this.#addButton(options, index);
			});
			this.#setStyle();
		}
	}

	#addButton(options, index) {
		const button = document.createElement("button");
		const text = document.createElement("span");
		const selectable = options.selectable === true;
		const selected = selectable && options.selected === true && (!this.radio || this.getSelected().length === 0);
		button.type = "button";
		button.disabled = options.enabled === false;
		button.classList.toggle("selectable", selectable);
		button.classList.toggle("selected", selected);
		if (typeof (options.iconClass) === "string") {
			const icon = document.createElement("div");
			icon.className = options.iconClass;
			button.append(icon);
		} else if (typeof (options.iconImage) === "string") {
			const icon = document.createElement("img");
			icon.src = options.iconImage;
			button.append(icon);
		}
		text.innerHTML = typeof (options.text) === "string" ? options.text : "";
		if (typeof (options.textClass) === "string") {
			text.className = options.textClass;
		}
		if (typeof (options.textData) === "object" && options.textData !== null) {
			Object.assign(text.dataset, options.textData);
		}
		if (text.className || Object.keys(text.dataset).length > 0) {
			button.append(text);
		}
		button.addEventListener("click", () => {
			if (button.classList.contains("selectable")) {
				this.selectButton(index, this.radio ? true : !button.classList.contains("selected"));
			} else {
				this.#onClick(index, null);
			}
		});
		button.addEventListener("dblclick", () => {
			if (!button.disabled) {
				this.#onDblClick(index, button.classList.contains("selectable") ? button.classList.contains("selected") : null);
			}
		});
		if (options.hidden !== true) {
			this.#htmlElement.append(button);
		}
		this.#buttons.push(button);
	}

	#runCallback(name, index, selected) {
		const options = this.buttons[index];
		const callback = typeof (options[name]) === "function" ? options[name] : this[name];
		if (typeof (callback) === "function") {
			callback(index, selected, options);
		}
	}

	#onClick(index, selected) {
		this.#runCallback("onClick", index, selected);
	}

	#onDblClick(index, selected) {
		this.#runCallback("onDblClick", index, selected);
	}

	selectButton(index, selected = true, runCallback = true) {
		const button = this.getButton(index);
		if (button instanceof HTMLButtonElement && button.classList.contains("selectable") && !button.disabled) {
			this.#setSelected(index, selected);
			if (runCallback) {
				this.#onClick(index, selected);
			}
		}
	}

	enableButton(index, enabled = true) {
		const button = this.getButton(index);
		if (button instanceof HTMLButtonElement && typeof (enabled) === "boolean") {
			button.disabled = !enabled;
		}
	}

	hiddenButton(index, hidden = true) {
		const htmlElement = this.#htmlElement;
		const button = this.getButton(index);
		if (htmlElement instanceof HTMLElement && button instanceof HTMLButtonElement && typeof (hidden) === "boolean") {
			if (hidden) {
				button.remove();
			} else if (button.parentNode !== htmlElement) {
				const next = this.#buttons.slice(index + 1).find(element => element.parentNode === htmlElement) || null;
				htmlElement.insertBefore(button, next);
			}
		}
	}

	destroy() {
		const htmlElement = this.#htmlElement;
		if (htmlElement instanceof HTMLElement) {
			htmlElement.remove();
		}
		this.#buttons = [];
		Object.keys(this.#properties).forEach(name => {
			delete this.#properties[name];
		});
	}
}

/*
HTML output:

<div class="wui-buttonbar [flat] [join]">
	<button class="[selectable] [selected]">
		[<div class="{iconClass}"></div>|<img src="{iconImage}">]
		<span class="{textClass}" data-{key1}="{value1}" ...>{text}</span>
	</button>
	...
</div>
*/
