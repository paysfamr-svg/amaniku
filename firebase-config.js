// Firebase Configuration
// Replace with your own Firebase config
const firebaseConfig = {
    apiKey: "YOUR_API_KEY",
    authDomain: "your-project.firebaseapp.com",
    projectId: "your-project-id",
    storageBucket: "your-project.appspot.com",
    messagingSenderId: "123456789",
    appId: "1:123456789:web:abcdef123456"
};

// Initialize Firebase (if available)
let app, auth, db, analytics;

try {
    if (typeof firebase !== 'undefined') {
        app = firebase.initializeApp(firebaseConfig);
        auth = firebase.auth();
        db = firebase.firestore();
        analytics = firebase.analytics();
        console.log('Firebase initialized');
    } else {
        console.log('Firebase SDK not loaded - using localStorage mode');
    }
} catch (e) {
    console.log('Firebase init error:', e);
}

// Export for use in app.js
window.firebaseConfig = firebaseConfig;
window.firebaseApp = app;
window.firebaseAuth = auth;
window.firebaseDB = db;
