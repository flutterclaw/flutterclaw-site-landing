# flutterclaw.ai

The site of [FlutterClaw](https://github.com/flutterclaw/flutterclaw). Plain HTML, CSS and JavaScript, without a build.
A push to `main` publishes it with GitHub Pages.

## When a store approves the app

Open [`stores.js`](stores.js), paste the address of the app between the quotes, commit and push:

```js
window.STORES = {
  appStore: "https://apps.apple.com/app/id0000000000",
  googlePlay: "https://play.google.com/store/apps/details?id=ai.flutterclaw.flutterclaw",
};
```

The buttons, the texts and the links to the beta follow. An empty address means "in review", and each store works on its own.
The site shows it after about ten minutes, because browsers keep the old page that long.

## Look at it here

```sh
python3 -m http.server 8791
```

Then open <http://localhost:8791>. Add `?stores=ios`, `?stores=android` or `?stores=live` to see the page as it will be after
the approval. That works only on your own computer.

## Files

| File | Content |
|---|---|
| `stores.js` | The addresses of the stores |
| `site.js` | Turns the page from "in review" to "available" |
| `orb.js` | The orb of an agent, painted as the app paints it |
| `beta/`, `firestore.rules` | The form for testers on Android. Its fields have to match the rules |
| `scripts/` | Exports the addresses of the testers. It is not published |

After a change of `site.css`, `site.js`, `orb.js`, `analytics.js` or `beta/form.js`, raise its `?v=` in the pages that load it.
A new file in the root has to be added to `.github/workflows/static.yml`.
