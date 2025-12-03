import { css, html, LitElement } from "lit";
import { createRef, ref } from "lit/directives/ref.js";
import { when } from "lit/directives/when.js";

export class OlStarRating extends LitElement {

	/** @type {import("lit").PropertyDeclarations} */
	static properties = {
		label: { type: String },
		value: { type: Number },
		max: { type: Number },
		precision: { type: Number },
		readonly: { type: Boolean, reflect: true },
		disabled: { type: Boolean, reflect: true },
		size: { type: String, default: 'medium' },
	}

	static styles = css`
		:host {
			box-sizing: border-box;
			display: block;
			display: flex;
			flex-direction: column;
			justify-content: center;
			gap: 4px;
		}

		p {
			color: #EEE;
			font-family: Arial, sans-serif;
			margin:0;
		}

		ol-rating {
			margin-bottom: 6px;
		}

		button {
			width: 100%;
		}
	`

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
	}

	/**
	 * @private
	 * @type {import("lit/directives/ref.js").Ref<import("./ol-rating").OlRating>}
	 */
	rating = createRef();

	firstUpdated() {
		if (this.rating.value) {
			this.rating.value.addEventListener('change', (e) => {
				this.value = e.detail.value;
			});
		}
	}

	render() {
		return html`
			<p>${this.label}</p>
			<ol-rating
				${ref(this.rating)}
				.label=${this.label}
				.value=${this.value}
				.max=${this.max}
				.precision=${this.precision}
				.size=${this.size}
				?readonly=${this.readonly}
				?disabled=${this.disabled}
			></ol-rating>
			${when(this.value, () => html`<button @click=${this._clear}>Clear my rating</button>`)}
		`
	}

	_clear() {
		if (this.rating.value) {
			this.value = 0;
		}
	}
}
