import { initializeApp } from 'firebase/app'

const firebaseConfig = {
  apiKey: "AIzaSyDQ1Ra481suaCFwUkDcnCvVrLKIOH5d0KA",
  authDomain: "kyau-contact.firebaseapp.com",
  projectId: "kyau-contact",
  storageBucket: "kyau-contact.firebasestorage.app",
  messagingSenderId: "394410826424",
  appId: "1:394410826424:web:8fe7bf2b350bdcc88eb24d"
};


export const app = initializeApp(firebaseConfig)
