// student-login.js
import {
  registerStudent,
  loginStudent,
  signInWithGoogle,
  sendPasswordReset,
  watchAuth,
  getCurrentStudentProfile
} from "./auth-service.js";

const $ = (id) => document.getElementById(id);

document.querySelectorAll(".tab").forEach(tab => {
  tab.addEventListener("click", () => {
    document.querySelectorAll(".tab").forEach(t => t.classList.toggle("active", t === tab));
    document.querySelectorAll(".pane").forEach(p =>
      p.classList.toggle("active", p.dataset.pane === tab.dataset.pane));
  });
});

function showMsg(el, text, ok = false) {
  el.textContent = text;
  el.className = "msg " + (ok ? "ok" : "error");
}

function goToReturnTo(fallback = "index.html") {
  const returnTo = sessionStorage.getItem("mytertiary_returnTo") || fallback;
  sessionStorage.removeItem("mytertiary_returnTo");
  window.location.href = returnTo;
}

watchAuth(async (user) => {
  if (!user) return;
  const profile = await getCurrentStudentProfile();
  if (profile) goToReturnTo("index.html");
});

$("loginForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const btn = e.target.querySelector("button[type=submit]");
  btn.disabled = true;
  btn.innerHTML = `<i class="fas fa-spinner fa-spin"></i> Signing in…`;
  try {
    await loginStudent($("loginEmail").value, $("loginPassword").value);
    showMsg($("loginMsg"), "Signed in. Redirecting…", true);
    setTimeout(() => goToReturnTo("index.html"), 500);
  } catch (err) {
    showMsg($("loginMsg"), friendlyAuthError(err));
  } finally {
    btn.disabled = false;
    btn.innerHTML = `<i class="fas fa-right-to-bracket"></i> Sign In`;
  }
});

$("registerForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const btn = e.target.querySelector("button[type=submit]");
  btn.disabled = true;
  btn.innerHTML = `<i class="fas fa-spinner fa-spin"></i> Creating…`;
  try {
    await registerStudent({
      firstName: $("regFirstName").value,
      lastName:  $("regLastName").value,
      email:     $("regEmail").value,
      password:  $("regPassword").value
    });
    showMsg($("registerMsg"), "Account created. Redirecting…", true);
    setTimeout(() => goToReturnTo("index.html"), 600);
  } catch (err) {
    showMsg($("registerMsg"), friendlyAuthError(err));
  } finally {
    btn.disabled = false;
    btn.innerHTML = `<i class="fas fa-user-plus"></i> Create Account`;
  }
});

$("googleBtn").addEventListener("click", async () => {
  const btn = $("googleBtn");
  const original = btn.innerHTML;
  btn.disabled = true;
  btn.innerHTML = `<i class="fas fa-spinner fa-spin"></i> Signing in with Google…`;
  try {
    await signInWithGoogle();
    setTimeout(() => goToReturnTo("index.html"), 400);
  } catch (err) {
    if (err.code !== "auth/popup-closed-by-user" && err.code !== "auth/cancelled-popup-request") {
      showMsg($("loginMsg"), friendlyAuthError(err));
      document.querySelectorAll(".tab").forEach(t =>
        t.classList.toggle("active", t.dataset.pane === "login"));
      document.querySelectorAll(".pane").forEach(p =>
        p.classList.toggle("active", p.dataset.pane === "login"));
    }
  } finally {
    btn.disabled = false;
    btn.innerHTML = original;
  }
});

$("forgotLink").addEventListener("click", (e) => {
  e.preventDefault();
  const email = $("loginEmail").value.trim();
  if (email && $("resetEmail")) $("resetEmail").value = email;
  document.querySelectorAll(".tab").forEach(t =>
    t.classList.toggle("active", t.dataset.pane === "reset"));
  document.querySelectorAll(".pane").forEach(p =>
    p.classList.toggle("active", p.dataset.pane === "reset"));
  $("resetEmail").focus();
});

$("resetForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const btn = e.target.querySelector("button[type=submit]");
  const email = $("resetEmail").value.trim();
  if (!email) {
    showMsg($("resetMsg"), "Please enter your email address.");
    return;
  }
  btn.disabled = true;
  btn.innerHTML = `<i class="fas fa-spinner fa-spin"></i> Sending…`;
  try {
    await sendPasswordReset(email);
    showMsg($("resetMsg"), "Reset link sent. Check your inbox (and spam folder).", true);
    $("resetForm").reset();
  } catch (err) {
    showMsg($("resetMsg"), friendlyAuthError(err));
  } finally {
    btn.disabled = false;
    btn.innerHTML = `<i class="fas fa-paper-plane"></i> Send Reset Link`;
  }
});

function friendlyAuthError(err) {
  const map = {
    "auth/email-already-in-use":       "That email is already registered. Try signing in instead.",
    "auth/invalid-email":              "Please enter a valid email address.",
    "auth/weak-password":              "Password must be at least 6 characters.",
    "auth/invalid-credential":         "Incorrect email or password.",
    "auth/user-not-found":             "No account found with this email.",
    "auth/wrong-password":             "Incorrect password.",
    "auth/too-many-requests":          "Too many attempts. Please try again later.",
    "auth/network-request-failed":     "Network error. Check your connection.",
    "auth/popup-blocked":              "Your browser blocked the Google popup. Allow popups for this site and try again.",
    "auth/popup-closed-by-user":       "Google sign-in was cancelled.",
    "auth/account-exists-with-different-credential":
      "An account already exists with this email using a different sign-in method. Try signing in with email/password instead.",
    "auth/credential-already-in-use":  "This Google account is already linked to another user.",
    "auth/operation-not-allowed":      "Google sign-in is not enabled for this project. Contact the admin."
  };
  return map[err.code] || err.message;
}
