// Visits of this site, as /privacy says. The app itself has nothing like this.
window.FIREBASE = {
  apiKey: 'AIzaSyAWXmRVCFNFQBqK4Z3ZGJKKQHbrc6C4yB8',
  authDomain: 'flutterclaw-c226e.firebaseapp.com',
  projectId: 'flutterclaw-c226e',
  storageBucket: 'flutterclaw-c226e.firebasestorage.app',
  messagingSenderId: '161783475403',
  appId: '1:161783475403:web:4c1e884c7ff5f71c51bf4e',
  measurementId: 'G-FPJVS11VK3',
};
if (window.firebase) {
  firebase.initializeApp(window.FIREBASE);
  // A blocker may take the script of the analytics away. The form has to work all the same.
  try {
    if (!/^(localhost|127\.0\.0\.1)$/.test(location.hostname)) firebase.analytics();
  } catch (error) {
    console.warn(error);
  }
}
