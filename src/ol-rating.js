import WaRating from '@awesome.me/webawesome/dist/components/rating/rating.js';
import { html, LitElement } from 'lit';
import { ref, createRef } from 'lit/directives/ref.js';
import { ifDefined } from 'lit/directives/if-defined.js';

export class OlRating extends LitElement {
	/** @type {import("lit").PropertyDeclarations} */
	static properties = {
		label: { type: String },
		value: { type: Number },
		max: { type: Number },
		precision: { type: Number },
		readonly: { type: Boolean, reflect: true },
		disabled: { type: Boolean, reflect: true },
		size: { type: String, default: 'medium' },
	};

	static Events = {
		Change: "change",
		Hover: "ol-hover",
	}

	constructor() {
		super();
		/**
		 * @public
		 * @type {string}
		 */
		this.label = '';

		/**
		 * @public
		 * @type {number}
		 */
		this.value = 0;

		/**
		 * @public
		 * @type {number}
		 */
		this.max = 5;

		/**
		 * @public
		 * @type {number}
		 */
		this.precision = 1;

		/**
		 * @public
		 * @type {boolean}
		 */
		this.readonly = false;

		/**
		 * @public
		 * @type {boolean}
		 */
		this.disabled = false;

		/**
		 * @public
		 * @type {string}
		 */
		this.size = 'medium';

		/**
		 * @public
		 * @type {undefined | ((value: number, isSelected: boolean) => string)}
		 */
		this.getSymbol = undefined;
	}

	focus() {
		this._ref.value?.focus();
	}

	blur() {
		this._ref.value?.blur();
	}

	render() {
		return html`<wa-rating
		 ${ref(this._ref)}
			@change=${this._onChange}
			@wa-hover=${this._onHover}
			.label=${this.label}
			.value=${this.value}
			.max=${this.max}
			.precision=${this.precision}
			.size=${this.size}
			.getSymbol=${ifDefined(this.getSymbol)}
			?readonly=${this.readonly}
			?disabled=${this.disabled}
		></wa-rating>`;
	}

	/**
	 * @private
	 * @type {import("lit/directives/ref.js").Ref<WaRating>}
	 */
	_ref = createRef();

	/**
	 * @private
	 * @param {Event} e
	 */
	_onChange(e) {
		e.stopPropagation();
		this.dispatchEvent(new CustomEvent(OlRating.Events.Change, {
			detail: {
				value: this._ref.value?.value ?? 0,
			},
			bubbles: true,
			composed: true,
		}));
	}

	/**
	 * @private
	 * @param {CustomEvent} e
	 */
	_onHover(e) {
		e.stopPropagation();
		this.dispatchEvent(new CustomEvent(OlRating.Events.Hover, {
			detail: {
				phase: e.detail.phase,
				value: e.detail.value,
			},
			bubbles: true,
			composed: true,
		}));
	}
}
