<template>
	<Card class="contact" id="mc_embed_signup">
		<p class="mb-half"><strong>👋 Say Hi.</strong></p>
		<p>
			If you have a product that should be doing more with AI, book a 30 minute call. For anything else, send a message here and I'll reply by email.
		</p>
		<form
			v-if="!sent"
			name="contact"
			method="POST"
			action="/"
			data-netlify="true"
			netlify-honeypot="bot-field"
			class="contact__form"
			@submit.prevent="submit"
		>
			<input type="hidden" name="form-name" value="contact" />
			<p hidden>
				<label>Leave this empty <input name="bot-field" v-model="form.bot" /></label>
			</p>
			<label for="contact-name">Name</label>
			<input id="contact-name" name="name" type="text" autocomplete="name" required v-model="form.name" />
			<label for="contact-email">Email</label>
			<input id="contact-email" name="email" type="email" autocomplete="email" required v-model="form.email" />
			<label for="contact-message">Message</label>
			<textarea id="contact-message" name="message" rows="5" required v-model="form.message"></textarea>
			<p v-if="error" class="contact__error" role="alert">
				That didn't send. Try again, or use the email button below.
			</p>
			<button type="submit" class="button primary button--large" :disabled="sending">
				<span>{{ sending ? 'Sending…' : 'Send message' }}</span>
			</button>
		</form>
		<p v-else class="contact__done" role="status">
			Thanks, your message is on its way. I'll reply by email.
		</p>
		<p class="home-links text-center ">
			<a target="_blank" rel="noopener noreferrer" href="https://calendly.com/hardsshah/30mins" class="button button--large">
				<span>Book a call</span>
			</a>
			<a  href="mailto:mail.hardikshah@gmail.com" class="button button--large">
				<span>Email me</span>
			</a>
		</p>
	</Card>
</template>

<script>
export default {
	data() {
		return {
			form: { name: '', email: '', message: '', bot: '' },
			sending: false,
			sent: false,
			error: false
		}
	},
	methods: {
		submit() {
			this.sending = true
			this.error = false
			const body = new URLSearchParams({
				'form-name': 'contact',
				'bot-field': this.form.bot,
				name: this.form.name,
				email: this.form.email,
				message: this.form.message
			}).toString()
			fetch('/', {
				method: 'POST',
				headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
				body
			})
				.then(response => {
					if (!response.ok) throw new Error(response.status)
					this.sent = true
				})
				.catch(() => {
					this.error = true
				})
				.then(() => {
					this.sending = false
				})
		}
	}
}
</script>

<style lang="scss">
.contact__form {
	display: flex;
	flex-direction: column;
	text-align: left;
	margin-bottom: var(--space);

	label {
		font-size: 0.9rem;
		margin-bottom: 0.25rem;
	}

	input,
	textarea {
		width: 100%;
		margin-bottom: 1rem;
		padding: 0.6rem 0.75rem;
		font: inherit;
		color: var(--body-color);
		background: rgba(127, 127, 127, 0.12);
		border: 1px solid rgba(127, 127, 127, 0.55);
		border-radius: var(--border-radius);
	}

	input:focus,
	textarea:focus {
		outline: 2px solid var(--primary-color);
		outline-offset: 1px;
	}

	button {
		align-self: center;
		cursor: pointer;
	}

	button[disabled] {
		opacity: 0.6;
		cursor: wait;
	}
}

.contact__error {
	color: #c0392b;
}

.contact__done {
	padding: 1rem;
	background: var(--success-bg);
	border-radius: var(--border-radius);
}
</style>
