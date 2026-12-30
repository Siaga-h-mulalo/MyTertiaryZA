// auth-service.js
import { auth, db } from "./firebase-config.js";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signInWithPopup,
  GoogleAuthProvider,
  sendPasswordResetEmail,
  signOut,
  onAuthStateChanged,
  setPersistence,
  browserLocalPersistence
} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";
import {
  doc, getDoc, setDoc, serverTimestamp
} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

/* ============================================================
   FOREVER SESSION SETUP
   - LOCAL persistence: survives browser close + device restart
   - No idle timeout
   - Background token refresh every 50 minutes
   ============================================================ */
let _persistenceReady = setPersistence(auth, browserLocalPersistence).catch(err => {
  console.warn("[auth] Could not set LOCAL persistence:", err.message);
});

// Token refresh heartbeat — runs while the page is open.
// Keeps the ID token fresh; refresh token itself never expires.
let _refreshTimer = null;
function startTokenRefreshLoop() {
  if (_refreshTimer) clearInterval(_refreshTimer);
  _refreshTimer = setInterval(async () => {
    if (!auth.currentUser) return;
    try {
      await auth.currentUser.getIdToken(true);
      // console.debug("[auth] token refreshed");
    } catch (e) {
      // Token invalid (password changed, account disabled, etc.) — user will be signed out naturally
    }
  }, 50 * 60 * 1000); // 50 min
}
onAuthStateChanged(auth, (user) => {
  if (user) startTokenRefreshLoop();
  else if (_refreshTimer) { clearInterval(_refreshTimer); _refreshTimer = null; }
});

const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({ prompt: "select_account" });

/* ---------- Email / password ---------- */

export async function registerStudent({ firstName, lastName, email, password }) {
  await _persistenceReady;
  const cred = await createUserWithEmailAndPassword(auth, email.trim(), password);
  const uid = cred.user.uid;

  await setDoc(doc(db, "students", uid), {
    firstName: firstName.trim(),
    lastName: lastName.trim(),
    email: email.trim(),
    createdAt: serverTimestamp(),
    savedInstitutions: [],
    applications: [],
    authProvider: "password"
  });

  return cred.user;
}

export async function loginStudent(email, password) {
  await _persistenceReady;
  const cred = await signInWithEmailAndPassword(auth, email.trim(), password);
  return cred.user;
}

/* ---------- Google ---------- */

export async function signInWithGoogle() {
  await _persistenceReady;
  const cred = await signInWithPopup(auth, googleProvider);
  const user = cred.user;
  const uid = user.uid;

  const ref = doc(db, "students", uid);
  const snap = await getDoc(ref);

  if (!snap.exists()) {
    const [firstName, ...rest] = (user.displayName || "").trim().split(/\s+/);
    const lastName = rest.join(" ");
    await setDoc(ref, {
      firstName: firstName || "",
      lastName: lastName || "",
      email: user.email || "",
      photoURL: user.photoURL || "",
      createdAt: serverTimestamp(),
      savedInstitutions: [],
      applications: [],
      authProvider: "google"
    });
  }

  return user;
}

/* ---------- Password reset ---------- */

export async function sendPasswordReset(email) {
  await sendPasswordResetEmail(auth, email.trim());
}

/* ---------- Session ---------- */

export function logoutStudent() {
  if (_refreshTimer) { clearInterval(_refreshTimer); _refreshTimer = null; }
  return signOut(auth);
}

export function watchAuth(callback) {
  return onAuthStateChanged(auth, callback);
}

export async function getCurrentStudentProfile() {
  const user = auth.currentUser;
  if (!user) return null;
  const snap = await getDoc(doc(db, "students", user.uid));
  if (!snap.exists()) return null;
  return { uid: user.uid, email: user.email, ...snap.data() };
}
