// public-data.js
import { db, auth } from "./firebase-config.js";
import "./auth-service.js";
import {
  collection, getDocs, query, where
} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

async function loadCollection(name) {
  try {
    const snap = await getDocs(collection(db, name));
    return snap.docs.map(d => ({ _id: d.id, ...d.data() }));
  } catch (err) {
    console.warn(`[public-data] Could not load "${name}":`, err.message);
    return [];
  }
}

async function loadPublicSettings() {
  try {
    const snap = await getDocs(collection(db, "settings"));
    const global = snap.docs.find(d => d.data().docId === "global" || d.id === "global");
    return global ? { _id: global.id, ...global.data() } : {};
  } catch (err) {
    console.warn("[public-data] Could not load settings:", err.message);
    return {};
  }
}

async function loadActiveAnnouncements() {
  try {
    const snap = await getDocs(
      query(collection(db, "announcements"), where("active", "==", true))
    );
    return snap.docs.map(d => ({ _id: d.id, ...d.data() }));
  } catch (err) {
    console.warn("[public-data] Could not load announcements:", err.message);
    return [];
  }
}

(async function init() {
  const [universities, colleges, courses, announcements, settings] = await Promise.all([
    loadCollection("universities"),
    loadCollection("colleges"),
    loadCollection("courses"),
    loadActiveAnnouncements(),
    loadPublicSettings()
  ]);

  window.MyTertiaryData = {
    universities: universities || [],
    colleges: colleges || [],
    courses: courses || [],
    announcements: announcements || [],
    settings: settings || {},
    loadedAt: Date.now()
  };

  window.dispatchEvent(new CustomEvent("mytertiary:data-ready", {
    detail: window.MyTertiaryData
  }));
})();