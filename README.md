# Website

This website is built using [Docusaurus](https://docusaurus.io/), a modern static website generator.

# Development

1. Use `npm start` to run the docs locally.
2. Verify how the deployed version would look like with `npm run release && npm run serve`.

# Generate API doc
```
$ yarn generate
```

## Warnings

1. The build step may lack some of the newer features of CSS, to the effect that something may work when running with `docusaurus start`, but not work after building the solution, e.g. [CSS Nesting](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_nesting/Using_CSS_nesting).