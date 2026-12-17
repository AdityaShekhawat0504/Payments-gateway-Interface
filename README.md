# Secure Checkout Demo

[![CI](https://github.com/AdityaShekhawat0504/Payments-gateway-Interface/actions/workflows/ci.yml/badge.svg)](https://github.com/AdityaShekhawat0504/Payments-gateway-Interface/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

A frontend-only checkout form that validates card details in the browser. It is a
demo for learning client-side validation: **no payment is processed and nothing is
sent to a server.**

![Checkout form](docs/checkout.png)

## Features

- **Card number:** Luhn checksum, 13–19 digits, auto-spacing, card network detection
  (Visa, Mastercard, American Express, Discover, JCB, Diners Club)
- **Expiry:** `MM/YY` auto-formatting; a card is valid through the last day of its expiry month
- **CVV:** 4 digits for American Express, 3 for every other network
- **Name:** Unicode letters, so names like *José Müller* are accepted
- **Amount:** positive, at most two decimal places
- Accessible markup: labels, `aria-describedby` error messages, live regions
- Unit tests for every validator, run in CI on each push

## Run it

No build step. Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

## Test cards

| Number | Result |
|---|---|
| `4111 1111 1111 1111` | Visa, succeeds |
| `5555 5555 5555 4444` | Mastercard, succeeds |
| `3782 822463 10005` | American Express (4-digit CVV), succeeds |
| `4000 0000 0000 0002` | Valid number that always declines, to show the failure path |
| `4111 1111 1111 1112` | Fails the Luhn check |

Use any future expiry date, any CVV of the right length, and any amount.

## Tests

```bash
npm test   # Node 18+, no dependencies
```

## Project structure

```text
index.html               Form markup
styles.css               Styles
script.js                PaymentFormValidator (validation, formatting, demo submit)
tests/validator.test.js  Unit tests (node:test)
```

## License

MIT. See [LICENSE](LICENSE).
