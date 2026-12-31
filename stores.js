// The one place to change when a store approves the app.
//
// Paste the address of the app between the quotes, commit and push. Everything
// else follows: the buttons, the texts and the links to the beta.
// An empty address means "in review". Each store works on its own.
// It has to be the whole address, with https://. Anything else is ignored.
window.STORES = {
  // Looks like https://apps.apple.com/app/id0000000000
  appStore: "",

  // Will be https://play.google.com/store/apps/details?id=ai.flutterclaw.flutterclaw
  googlePlay: "",
};
