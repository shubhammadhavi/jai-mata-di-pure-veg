/* =====================================================================
   backend.js — where orders are stored.

   DEMO mode (FIREBASE = null, the default): orders stay inside this one
   browser. Open index.html and orders.html in two tabs of the same browser
   to try the whole flow.

   LIVE mode: create a free Firebase project (see SETUP.md) and paste its
   config below. Then orders reach the order screen on any phone or tablet.
   ===================================================================== */
export const FIREBASE = null;
/* export const FIREBASE = {
  apiKey: "…",
  authDomain: "….firebaseapp.com",
  projectId: "…",
  appId: "…",
}; */

export const LIVE = !!FIREBASE;

/* ---------------- Firebase (live) ---------------- */
const G = "https://www.gstatic.com/firebasejs/10.12.2/";
let fbp;
function fb() {
  return (fbp ||= (async () => {
    const [{ initializeApp }, fs, au] = await Promise.all([
      import(G + "firebase-app.js"),
      import(G + "firebase-firestore.js"),
      import(G + "firebase-auth.js"),
    ]);
    const app = initializeApp(FIREBASE);
    return { fs, db: fs.getFirestore(app), au, auth: au.getAuth(app) };
  })());
}

/* ---------------- Demo store (this browser only) ---------------- */
const KEY = "jmd_orders_demo";
const bc = "BroadcastChannel" in window ? new BroadcastChannel("jmd_orders") : null;
const local = new Set();
const readAll = () => { try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch { return []; } };
const writeAll = (a) => { localStorage.setItem(KEY, JSON.stringify(a.slice(0, 300))); bc?.postMessage(1); local.forEach((f) => f()); };
function onChange(f) {
  const h = (e) => { if (!e.key || e.key === KEY) f(); };
  local.add(f); addEventListener("storage", h); bc?.addEventListener("message", f);
  return () => { local.delete(f); removeEventListener("storage", h); bc?.removeEventListener("message", f); };
}

/* ---------------- API ---------------- */
export async function createOrder(order) {
  const data = { ...order, status: "new", ts: Date.now() };
  if (!LIVE) {
    const id = "d" + Date.now().toString(36);
    writeAll([{ id, ...data }, ...readAll()]);
    return id;
  }
  const { fs, db } = await fb();
  const ref = await fs.addDoc(fs.collection(db, "orders"), data);
  return ref.id;
}

export function watchOrder(id, cb) {
  if (!LIVE) { const run = () => cb(readAll().find((o) => o.id === id) || null); run(); return onChange(run); }
  let un = () => {}, dead = false;
  fb().then(({ fs, db }) => {
    if (!dead) un = fs.onSnapshot(fs.doc(db, "orders", id), (s) => cb(s.exists() ? { id: s.id, ...s.data() } : null), () => {});
  });
  return () => { dead = true; un(); };
}

export function watchOrders(cb, onErr = () => {}) {
  const since = Date.now() - 24 * 3600 * 1000;           // last 24 hours
  if (!LIVE) { const run = () => cb(readAll().filter((o) => o.ts >= since)); run(); return onChange(run); }
  let un = () => {}, dead = false;
  fb().then(({ fs, db }) => {
    if (dead) return;
    const q = fs.query(fs.collection(db, "orders"), fs.where("ts", ">=", since), fs.orderBy("ts", "desc"));
    un = fs.onSnapshot(q, (s) => cb(s.docs.map((d) => ({ id: d.id, ...d.data() }))), onErr);
  }).catch(onErr);
  return () => { dead = true; un(); };
}

export async function updateOrder(id, patch) {
  if (!LIVE) { writeAll(readAll().map((o) => (o.id === id ? { ...o, ...patch } : o))); return; }
  const { fs, db } = await fb();
  await fs.updateDoc(fs.doc(db, "orders", id), patch);
}

/* Staff sign-in for the order screen (live mode only) */
export async function staffUser() {
  if (!LIVE) return { demo: true };
  const { auth } = await fb();
  await auth.authStateReady();
  return auth.currentUser;
}
export async function staffSignIn(email, pass) {
  if (!LIVE) return;
  const { au, auth } = await fb();
  await au.setPersistence(auth, au.browserLocalPersistence);
  await au.signInWithEmailAndPassword(auth, email, pass);
}
