const { initializeApp } = require("firebase-admin/app");
const { getFirestore, FieldValue } = require("firebase-admin/firestore");
const { onDocumentCreated } = require("firebase-functions/v2/firestore");
const { onCall, HttpsError } = require("firebase-functions/v2/https");

initializeApp();

const db = getFirestore();

function dateKey(date = new Date()) {
  return date.toISOString().slice(0, 10);
}

function monthKey(date = new Date()) {
  return date.toISOString().slice(0, 7);
}

function yearKey(date = new Date()) {
  return String(date.getUTCFullYear());
}

function weekKey(date = new Date()) {
  const first = new Date(Date.UTC(date.getUTCFullYear(), 0, 1));
  const days = Math.floor((date - first) / 86400000);
  return `${date.getUTCFullYear()}-W${String(Math.ceil((days + first.getUTCDay() + 1) / 7)).padStart(2, "0")}`;
}

exports.onListenEvent = onDocumentCreated("tracks/{trackId}/listenEvents/{eventId}", async (event) => {
  const { trackId } = event.params;
  const snap = await db.doc(`tracks/${trackId}`).get();
  if (!snap.exists) return;
  const track = snap.data();
  const now = new Date();
  const periods = {
    day: dateKey(now),
    week: weekKey(now),
    month: monthKey(now),
    year: yearKey(now)
  };

  const writes = Object.entries(periods).map(([period, key]) => {
    return db.doc(`charts/${period}_${key}/tracks/${trackId}`).set({
      trackId,
      title: track.title,
      artistId: track.artistId,
      artistName: track.artistName,
      genre: track.genre,
      playCount: FieldValue.increment(1),
      updatedAt: FieldValue.serverTimestamp()
    }, { merge: true });
  });

  await Promise.all(writes);
});

exports.onTrackCreated = onDocumentCreated("tracks/{trackId}", async (event) => {
  const track = event.data.data();
  if (!track || !track.artistId) return;
  await db.doc(`artists/${track.artistId}`).set({
    ownerUid: track.artistId,
    displayName: track.artistName,
    trackCount: FieldValue.increment(1),
    updatedAt: FieldValue.serverTimestamp()
  }, { merge: true });
});

exports.setUserRole = onCall(async (request) => {
  if (!request.auth) throw new HttpsError("unauthenticated", "Login required.");
  const caller = await db.doc(`users/${request.auth.uid}`).get();
  if (!caller.exists || caller.data().role !== "admin") {
    throw new HttpsError("permission-denied", "Admin only.");
  }

  const { uid, role } = request.data || {};
  if (!uid || !["admin", "artist", "user"].includes(role)) {
    throw new HttpsError("invalid-argument", "Invalid uid or role.");
  }

  await db.doc(`users/${uid}`).set({
    role,
    updatedAt: FieldValue.serverTimestamp()
  }, { merge: true });

  return { ok: true };
});
