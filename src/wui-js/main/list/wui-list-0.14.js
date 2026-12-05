/*
 * @file wui-list-0.14.js
 * @class WUIList
 * @version 0.14
 * @author Sergio E. Belmar V. (wuijs.project@gmail.com)
 * @copyright Sergio E. Belmar V. (wuijs.project@gmail.com)
 */

class WUIList {

	static version = "0.14";
	static #defaults = {
		selector: ".wui-list",
		paging: 0,
		columns: [],
		rows: [],
		buttons: [],
		buttonsStyle: "round",
		onPrint: null,
		onClick: null
	};

	#properties = {};
	#htmlElement;
	#strips;
	#transitionCleanups = new Map();

	constructor(properties = {}) {
		const defaults = structuredClone(WUIList.#defaults);
		Object.entries(defaults).forEach(([name, value]) => {
			this[name] = name in properties ? properties[name] : value;
		});
		this.#properties.page = 0;
		this.#strips = null;
		this.#initHtml();
	}

	get selector() {
		return this.#properties.selector;
	}

	get paging() {
		return this.#properties.paging;
	}

	get page() {
		return this.#properties.page;
	}

	get pages() {
		return this.#properties.paging === 0 ? 1 : Math.ceil(this.#properties.rows.length / this.#properties.paging);
	}

	get total() {
		return this.#properties.rows.length;
	}

	get columns() {
		return this.#properties.columns;
	}

	get rows() {
		return this.#properties.rows;
	}

	get buttons() {
		return this.#properties.buttons;
	}

	get buttonsStyle() {
		return this.#properties.buttonsStyle;
	}

	get onPrint() {
		return this.#properties.onPrint;
	}

	get onClick() {
		return this.#properties.onClick;
	}

	set selector(value) {
		if (typeof (value) === "string" && value !== "") {
			this.#properties.selector = value;
			this.#htmlElement = document.querySelector(value);
		}
	}

	set paging(value) {
		if (typeof (value) === "number" || (typeof (value) === "string" && value.match(/^\d+$/))) {
			this.#properties.paging = parseInt(value);
		}
	}

	set columns(value) {
		if (Array.isArray(value)) {
			this.#properties.columns = value;
		}
	}

	set rows(value) {
		if (Array.isArray(value)) {
			this.#properties.rows = value;
		}
	}

	set buttons(value) {
		if (Array.isArray(value)) {
			this.#properties.buttons = value;
		}
	}

	set buttonsStyle(value) {
		if (typeof (value) === "string" && value.match(/^(round|stretch)$/i)) {
			this.#properties.buttonsStyle = value.toLowerCase();
		}
	}

	set onPrint(value) {
		if (typeof (value) === "function" || value === null) {
			this.#properties.onPrint = value;
		}
	}

	set onClick(value) {
		if (typeof (value) === "function" || value === null) {
			this.#properties.onClick = value;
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

	#resolveButtonOption(name, type, fallback, rowButtonOptions, buttonOptions, index, id) {
		const rowValue = rowButtonOptions[name];
		const value = buttonOptions[name];
		return typeof (rowValue) === type ? rowValue :
			typeof (value) === type ? value :
			typeof (value) === "function" ? value(index, id) :
			fallback;
	}

	#getClientX(event) {
		return event.type.startsWith("touch") ? event.touches[0].clientX : event.clientX;
	}

	#runTransition(element, property, onEnd) {
		const duration = element instanceof HTMLElement ? parseFloat(getComputedStyle(element).transitionDuration) * 1000 || 0 : 0;
		const finish = () => {
			this.#cancelTransition(element);
			onEnd();
		};
		const onTransitionEnd = event => {
			if (event.target === element && event.propertyName === property) {
				finish();
			}
		};
		this.#cancelTransition(element);
		if (duration > 0) {
			const timeout = setTimeout(finish, duration + 50);
			element.addEventListener("transitionend", onTransitionEnd);
			this.#transitionCleanups.set(element, () => {
				clearTimeout(timeout);
				element.removeEventListener("transitionend", onTransitionEnd);
				this.#transitionCleanups.delete(element);
			});
		} else {
			onEnd();
		}
	}

	#cancelTransition(element) {
		const cleanup = this.#transitionCleanups.get(element);
		if (typeof (cleanup) === "function") {
			cleanup();
		}
	}

	#cancelTransitions() {
		Array.from(this.#transitionCleanups.values()).forEach(cleanup => cleanup());
	}

	#updateEdges() {
		const htmlElement = this.#htmlElement;
		if (htmlElement instanceof HTMLDivElement) {
			const visibles = Array.from(htmlElement.children).filter(child => !child.classList.contains("hidden") && !(child.classList.contains("inner-row") && child.previousElementSibling !== null && child.previousElementSibling.classList.contains("hidden")));
			Array.from(htmlElement.children).forEach(child => {
				child.classList.toggle("first", child === visibles[0]);
				child.classList.toggle("last", child === visibles[visibles.length - 1]);
			});
		}
	}

	init() {
		this.#strips = [];
		if (this.rows.length > 0) {
			this.print();
		}
	}

	addColumn(options) {
		this.columns.push(options);
	}

	addRow(options) {
		this.rows.push(options);
	}

	addButton(options) {
		this.buttons.push(options);
	}

	print(page = this.page) {
		const htmlElement = this.#htmlElement;
		const paging = this.paging === 0 ? this.rows.length : this.paging;
		this.#strips = [];
		this.#cancelTransitions();
		if (htmlElement instanceof HTMLElement) {
			htmlElement.innerHTML = "";
		}
		if (htmlElement instanceof HTMLElement && page * paging >= 0 && page * paging < this.rows.length) {
			const ini = page * paging;
			const end = (page + 1) * paging > this.rows.length ? this.rows.length : (page + 1) * paging;
			for (let i = ini; i < end; i++) {
				const rowOptions = this.rows[i];
				const row = document.createElement("div");
				const strip = document.createElement("div");
				const id = "id" in rowOptions ? rowOptions.id : null;
				const slider = this.buttons.length > 0;
				const over = "over" in rowOptions ? rowOptions.over : true;
				const enabled = "enabled" in rowOptions ? rowOptions.enabled : true;
				const hidden = "hidden" in rowOptions ? rowOptions.hidden : false;
				row.dataset.index = i;
				if (id !== null) {
					row.dataset.id = id;
				}
				row.className = "row";
				row.classList.toggle("slider", slider);
				row.classList.toggle("non-over", !over);
				row.classList.toggle("disabled", !enabled);
				row.classList.toggle("hidden", hidden);
				row.append(strip);
				strip.className = "strip";
				this.#strips[i] = {
					element: strip,
					drag: false,
					initX: null,
					direction: null,
					open: false
				};
				this.columns.forEach((colOptions, j) => {
					const cell = document.createElement("div");
					cell.className = "cell";
					cell.classList.add(colOptions.align || "left");
					if (typeof (colOptions.width) === "number") {
						cell.style.width = colOptions.width + "px";
					} else {
						cell.style.flex = "1";
					}
					cell.style.textAlign = colOptions.align || "left";
					cell.innerHTML = rowOptions.data[j] || "";
					strip.append(cell);
				});
				strip.addEventListener("click", () => {
					const dragged = this.#strips[i].direction !== null;
					this.#strips[i].direction = null;
					if (!dragged) {
						if (typeof (this.onClick) === "function") {
							this.onClick(i, id, !row.classList.contains("disabled"), rowOptions);
						}
						this.#closeStrips();
					}
				});
				if (slider) {
					const buttons = document.createElement("div");
					buttons.className = "buttons under";
					this.buttons.forEach((btnOptions, b) => {
						const button = document.createElement("div");
						const icon = document.createElement("div");
						const rowBtnOptions = Array.isArray(rowOptions.buttons) && typeof (rowOptions.buttons[b]) === "object" && rowOptions.buttons[b] !== null ? rowOptions.buttons[b] : {};
						const iconClass = this.#resolveButtonOption("iconClass", "string", "", rowBtnOptions, btnOptions, i, id);
						const bgcolor = this.#resolveButtonOption("bgcolor", "string", "", rowBtnOptions, btnOptions, i, id);
						const danger = this.#resolveButtonOption("danger", "boolean", false, rowBtnOptions, btnOptions, i, id);
						const enabled = this.#resolveButtonOption("enabled", "boolean", true, rowBtnOptions, btnOptions, i, id);
						button.className = `button ${this.buttonsStyle}`;
						icon.className = "icon";
						if (!enabled) {
							button.classList.add("disabled");
						} else if (bgcolor !== "") {
							button.style.backgroundColor = bgcolor;
						} else if (danger) {
							button.classList.add("danger");
						}
						if (iconClass !== "") {
							iconClass.split(/\s+/).forEach(name => {
								icon.classList.add(name);
							});
						}
						button.addEventListener("click", () => {
							if (enabled && typeof (btnOptions.onClick) === "function") {
								btnOptions.onClick(i, id);
							}
							strip.style.marginRight = "0px";
						});
						button.append(icon);
						buttons.append(button);
					});
					row.append(buttons);
					["touchstart", "mousedown"].forEach(type => {
						strip.addEventListener(type, event => {
							if (!row.classList.contains("disabled") && !this.#strips[i].drag) {
								this.#strips[i].initX = this.#getClientX(event) - event.target.offsetParent.offsetLeft;
								this.#strips[i].drag = Boolean(type === "touchstart" || event.buttons === 1);
								this.#strips[i].direction = null;
								buttons.classList.remove("under");
							}
						});
					});
					["touchmove", "mousemove"].forEach(type => {
						strip.addEventListener(type, event => {
							if (this.#strips[i].drag) {
								const initX = parseFloat(this.#strips[i].initX);
								const moveX = this.#getClientX(event) - event.target.offsetParent.offsetLeft;
								const diffX = moveX - initX;
								const direction = diffX > 10 ? "right" : diffX < -10 ? "left" : null;
								if (direction === "left") {
									this.#closeStrips(i);
								}
								this.#strips[i].direction = direction;
							}
						});
					});
					["touchend", "mouseup"].forEach(type => {
						strip.addEventListener(type, () => {
							if (this.#strips[i].drag) {
								this.#strips[i].drag = false;
								this.#strips[i].initX = null;
								if (this.#strips[i].direction !== null) {
									if (this.#strips[i].direction === "left") {
										strip.style.marginRight = buttons.clientWidth + "px";
										this.#strips[i].open = true;
									} else if (this.#strips[i].direction === "right") {
										strip.style.marginRight = "0px";
										this.#strips[i].open = false;
									}
									this.#runTransition(strip, "margin-right", () => {
										if (!this.#strips[i].open) {
											buttons.classList.add("under");
										}
									});
								}
							}
						});
					});
				}
				htmlElement.append(row);
				if ("innerContent" in rowOptions && typeof (rowOptions.innerContent) === "string" && rowOptions.innerContent.trim() !== "") {
					const innerRow = document.createElement("div");
					const opened = Boolean("innerOpened" in rowOptions && rowOptions.innerOpened);
					innerRow.dataset.index = i;
					innerRow.className = "inner-row" + (!opened ? " hidden" : "");
					innerRow.innerHTML = rowOptions.innerContent;
					htmlElement.append(innerRow);
				}
			}
			this.#properties.page = page;
			this.#updateEdges();
			if (typeof (this.onPrint) === "function") {
				this.onPrint(page, this.pages, this.total);
			}
		}
	}

	#closeStrips(except = null) {
		this.#strips.forEach((strip, index) => {
			if (strip.open && index !== except) {
				strip.element.style.marginRight = "0px";
				strip.open = false;
			}
		});
	}

	enableRow(index, enabled = true) {
		const htmlElement = this.#htmlElement;
		if (index >= 0 && index < this.rows.length && htmlElement instanceof HTMLDivElement) {
			const row = htmlElement.querySelector(`.row[data-index="${index}"]`);
			if (row instanceof HTMLElement) {
				row.classList.toggle("disabled", !enabled);
			}
			this.rows[index].enabled = enabled;
		}
	}

	hiddenRow(index, hidden = true) {
		const htmlElement = this.#htmlElement;
		if (index >= 0 && index < this.rows.length && htmlElement instanceof HTMLDivElement) {
			const row = htmlElement.querySelector(`.row[data-index="${index}"]`);
			if (row instanceof HTMLElement) {
				row.classList.toggle("hidden", hidden);
			}
			this.rows[index].hidden = hidden;
			this.#updateEdges();
		}
	}

	openInnerRow(index, open = true) {
		const htmlElement = this.#htmlElement;
		if (index >= 0 && index < this.rows.length && "innerContent" in this.rows[index] && typeof (this.rows[index].innerContent) === "string" && this.rows[index].innerContent.trim() !== "" && htmlElement instanceof HTMLDivElement) {
			const innerRow = htmlElement.querySelector(`.inner-row[data-index="${index}"]`);
			if (innerRow instanceof HTMLElement) {
				innerRow.classList.toggle("hidden", !open);
				this.#updateEdges();
			}
		}
	}

	firstPage() {
		this.print(0);
	}

	lastPage() {
		const page = this.paging === 0 ? 0 : Math.ceil(this.rows.length / this.paging) - 1;
		this.print(page);
	}

	prevPage() {
		this.print(this.page - 1);
	}

	nextPage() {
		this.print(this.page + 1);
	}

	hasPrevPage() {
		const paging = this.paging === 0 ? this.rows.length : this.paging;
		return Boolean((this.page - 1) * paging >= 0);
	}

	hasNextPage() {
		const paging = this.paging === 0 ? this.rows.length : this.paging;
		return Boolean((this.page + 1) * paging < this.rows.length);
	}

	destroy() {
		const htmlElement = this.#htmlElement;
		this.#cancelTransitions();
		if (htmlElement instanceof HTMLElement) {
			htmlElement.innerHTML = "";
			htmlElement.remove();
		}
		Object.keys(this.#properties).forEach(name => {
			delete this.#properties[name];
		});
		this.#strips = undefined;
	}
}

/*
HTML output:
<div class="wui-list">
	<div class="row">
		<div class="strip">
			<div class="cell"></div>
			[...]
		</div>
		<div class="buttons">
			<div class="button (round|stretch)[ disabled|danger]">
				<div class="icon {iconClass}"></div>
			</div>
			[...]
		</div>
	</div>
	<div class="inner-row hidden">
		[...]
	</div>
	[...]
</div>
*/
