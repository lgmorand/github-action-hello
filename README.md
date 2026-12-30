# GitHub Action: hello world

Simple hello world action as a sample

The action runs the bundle committed in `dist/`. After changing `index.js`, run
`npm ci` then `npm run build`, and commit the updated `dist/` folder.

## Usage `main`

The first version of the action, as built in the book. It prints `Hello jean!`.

``` yaml
- uses: lgmorand/github-action-hello@main
  with:
    firstname: jean
```

## Usage V1

Prints `Hello jean`.

``` yaml
- uses: lgmorand/github-action-hello@v1
  with:
    firstname: jean
```

## Usage V2

Prints `Bonjour jean & morand`.

``` yaml
- uses: lgmorand/github-action-hello@v2
  with:
    firstname: jean
    lastname: morand
```
