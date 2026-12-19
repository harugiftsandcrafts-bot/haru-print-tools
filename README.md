# Haru Print Tools

A small, dependency-free print toolkit for graphic designers, print shops and personalised gift businesses.

## Tools

- Print dimensions to pixels at a chosen DPI/PPI
- ISO A0–A8 paper dimensions in millimetres, centimetres and inches
- Editable quantity-based badge pricing
- Production cost estimates with waste allowance, setup and markup
- Bulk quotation calculator with discounts, charges, optional tax and copyable summary

## Run locally

Download the source files into one folder and open `index.html` in a modern browser. No account, server, package installation or internet connection is required. All calculations run locally.

## Test

With Node.js installed, run:

```sh
node test.js
```

## Contributing

Suggestions, bug reports and pull requests are welcome. Please include expected results and add tests when changing a formula. Keep the interface usable on mobile and do not add automated data collection.

## Important notes

All price defaults are illustrative and editable; confirm actual business rates before quoting. The cost estimator treats waste as extra units and markup as a percentage added to cost, not profit margin. The quotation calculator applies discount to merchandise, adds extra charges, then applies tax to the resulting amount. Check legal and tax requirements separately.

## License

MIT. See LICENSE.
