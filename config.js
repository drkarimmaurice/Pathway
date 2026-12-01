/* Patient Pathway Portal – settings */
const FIREBASE_CONFIG = {
  apiKey: "AIzaSyD230l547TD9TwT1fDSWsCu79Sl0W5hf6o",
  authDomain: "pathway-807c1.firebaseapp.com",
  projectId: "pathway-807c1",
  storageBucket: "pathway-807c1.firebasestorage.app",
  messagingSenderId: "670071319194",
  appId: "1:670071319194:web:eba0e82385cce3d8d28d23"
};
const ADMIN_USERS = ["karim"];
const USER_DOMAIN = "pathway.local";
const ADMIN_EMAILS = ADMIN_USERS.map(u=>u.toLowerCase()+"@"+USER_DOMAIN);

