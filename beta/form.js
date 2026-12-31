// The rules of Firestore take exactly this: the address as the name of the document,
// and nothing but the address and the time in it. See firestore.rules.
(function () {
  const form = document.getElementById('beta-form');
  const email = document.getElementById('beta-email');
  const button = form.querySelector('button');
  const status = document.getElementById('beta-status');
  const say = (text, failed) => {
    status.textContent = text;
    status.classList.toggle('failed', Boolean(failed));
  };

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const address = email.value.trim().toLowerCase();
    // The same pattern as in firestore.rules.
    if (!/^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/.test(address)) {
      say('This address is not valid. Check it and try again.', true);
      return;
    }
    say('Sending…');
    button.disabled = true;
    // Without a connection Firestore keeps the entry and sends it later, without a word.
    const slow = setTimeout(
      () => say('This is not sent yet. Check your connection. It goes out by itself while this page stays open.', true),
      10000,
    );
    try {
      await firebase.firestore().collection('playClosedBetaSignups').doc(address).set({
        email: address,
        createdAt: firebase.firestore.FieldValue.serverTimestamp(),
      });
      form.reset();
      say('Thank you, you are on the list. Try the link below in a few days.');
    } catch (error) {
      console.error(error);
      if (error && error.code === 'permission-denied') {
        say('This address is on the list already.', true);
      } else {
        say('That did not work. Check your connection and try again.', true);
      }
    } finally {
      clearTimeout(slow);
      button.disabled = false;
    }
  });
  button.disabled = false;
})();
