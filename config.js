/* ============ SETUP – the only file you edit (see the setup screen in the app) ============ */
const FIREBASE_CONFIG = {
  apiKey: "PASTE_HERE",
  authDomain: "PASTE_HERE",
  projectId: "PASTE_HERE",
  storageBucket: "PASTE_HERE",
  messagingSenderId: "PASTE_HERE",
  appId: "PASTE_HERE"
};
const ADMIN_USERS = ["karim"];   // username(s) of the head of department – creates accounts, sets roles and the AI key
const USER_DOMAIN = "pathway.local";  // internal only – nobody needs a real email
const ADMIN_EMAILS = ADMIN_USERS.map(u=>u.toLowerCase()+"@"+USER_DOMAIN);
/* ================================================================================ */
