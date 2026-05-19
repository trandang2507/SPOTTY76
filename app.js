const DB_NAME = "bluepulse-v1";
const DB_VERSION = 1;
const FIREBASE_SDK_VERSION = "10.12.5";
const GENRES = ["Pop", "EDM", "Hip-hop", "Indie", "R&B", "Lo-fi", "Rock", "V-Pop"];
const ROLE_LABELS = {
  admin: "Admin",
  artist: "Nghệ sĩ",
  user: "Người dùng"
};

const demoAccounts = [
  { id: "admin-demo", username: "admin", password: "admin123", displayName: "Admin BluePulse", role: "admin", createdAt: 1 },
  { id: "artist-demo", username: "artist", password: "artist123", displayName: "Minh Aster", role: "artist", createdAt: 2 },
  { id: "user-demo", username: "user", password: "user123", displayName: "Listener Gen Z", role: "user", createdAt: 3 }
];

const baseFollowers = {
  "Nova Ki": 128430,
  "Minh Aster": 183900,
  "Kite City": 76200,
  "Lio Ray": 109300,
  "Maya Loop": 94800,
  "Ocean Kit": 151700,
  "Tuan Pixel": 68400,
  "The Daylights": 73100
};

const seedTracks = [
  { id: "skyline-rush", title: "Skyline Rush", artist: "Nova Ki", genre: "EDM", bpm: 126, duration: 36, seed: 11, color: ["#1283ff", "#33d7ff", "#44e3b2"], rank: { day: 2, week: 1, month: 3, year: 5 }, plays: 918000 },
  { id: "blue-hour", title: "Blue Hour", artist: "Minh Aster", genre: "V-Pop", bpm: 96, duration: 39, seed: 24, color: ["#0b5bd3", "#8fd3ff", "#ffd166"], rank: { day: 1, week: 4, month: 1, year: 2 }, plays: 1280000 },
  { id: "neon-salt", title: "Neon Salt", artist: "Kite City", genre: "Indie", bpm: 104, duration: 34, seed: 31, color: ["#00a7ff", "#ff7f76", "#f8f7ff"], rank: { day: 5, week: 3, month: 7, year: 8 }, plays: 642000 },
  { id: "midnight-bounce", title: "Midnight Bounce", artist: "Lio Ray", genre: "Hip-hop", bpm: 88, duration: 38, seed: 42, color: ["#064789", "#33d7ff", "#ff7f76"], rank: { day: 4, week: 7, month: 5, year: 3 }, plays: 804000 },
  { id: "soft-reset", title: "Soft Reset", artist: "Maya Loop", genre: "Lo-fi", bpm: 78, duration: 42, seed: 55, color: ["#0a2f61", "#44e3b2", "#c8ddeb"], rank: { day: 8, week: 6, month: 4, year: 6 }, plays: 501000 },
  { id: "wave-runner", title: "Wave Runner", artist: "Ocean Kit", genre: "Pop", bpm: 112, duration: 35, seed: 63, color: ["#1283ff", "#ffd166", "#33d7ff"], rank: { day: 3, week: 2, month: 2, year: 1 }, plays: 1512000 },
  { id: "after-class", title: "After Class", artist: "Tuan Pixel", genre: "R&B", bpm: 92, duration: 37, seed: 71, color: ["#0a2f61", "#b7a7ff", "#44e3b2"], rank: { day: 6, week: 5, month: 6, year: 4 }, plays: 771000 },
  { id: "electric-rain", title: "Electric Rain", artist: "The Daylights", genre: "Rock", bpm: 132, duration: 33, seed: 86, color: ["#071927", "#33d7ff", "#ff7f76"], rank: { day: 7, week: 8, month: 8, year: 7 }, plays: 436000 },
  { id: "city-kites", title: "City Kites", artist: "Nova Ki", genre: "Pop", bpm: 118, duration: 40, seed: 96, color: ["#0b5bd3", "#44e3b2", "#ffd166"], rank: { day: 9, week: 9, month: 9, year: 10 }, plays: 391000 },
  { id: "deep-blue-chat", title: "Deep Blue Chat", artist: "Maya Loop", genre: "Lo-fi", bpm: 82, duration: 41, seed: 108, color: ["#06111f", "#1283ff", "#96b5cf"], rank: { day: 10, week: 10, month: 10, year: 9 }, plays: 322000 }
];

const $ = (selector) => document.querySelector(selector);
const dom = {
  searchInput: $("#searchInput"),
  uploadButton: $("#uploadButton"),
  fileInput: $("#fileInput"),
  accountName: $("#accountName"),
  accountRole: $("#accountRole"),
  cloudStatus: $("#cloudStatus"),
  authOpen: $("#authOpen"),
  logoutButton: $("#logoutButton"),
  adminNavLink: $("#adminNavLink"),
  heroCover: $("#heroCover"),
  heroTitle: $("#heroTitle"),
  heroMeta: $("#heroMeta"),
  heroPlay: $("#heroPlay"),
  shuffleButton: $("#shuffleButton"),
  recommendations: $("#recommendations"),
  tasteLabel: $("#tasteLabel"),
  genreFilter: $("#genreFilter"),
  trackList: $("#trackList"),
  uploadStatus: $("#uploadStatus"),
  uploadPanel: $(".upload-panel"),
  uploadGate: $("#uploadGate"),
  dropZone: $("#dropZone"),
  uploadArtist: $("#uploadArtist"),
  uploadGenre: $("#uploadGenre"),
  chartList: $("#chartList"),
  playlistForm: $("#playlistForm"),
  playlistName: $("#playlistName"),
  playlistTabs: $("#playlistTabs"),
  playlistTracks: $("#playlistTracks"),
  queueList: $("#queueList"),
  queueCount: $("#queueCount"),
  artistGrid: $("#artistGrid"),
  followCount: $("#followCount"),
  admin: $("#admin"),
  adminSummary: $("#adminSummary"),
  adminArtistRank: $("#adminArtistRank"),
  adminAccountList: $("#adminAccountList"),
  downloadCount: $("#downloadCount"),
  playerCover: $("#playerCover"),
  playerTitle: $("#playerTitle"),
  playerArtist: $("#playerArtist"),
  playPause: $("#playPause"),
  nextButton: $("#nextButton"),
  currentTime: $("#currentTime"),
  duration: $("#duration"),
  progress: $("#progress"),
  downloadCurrent: $("#downloadCurrent"),
  volume: $("#volume"),
  toast: $("#toast"),
  authOverlay: $("#authOverlay"),
  authClose: $("#authClose"),
  authTitle: $("#authTitle"),
  authForm: $("#authForm"),
  authUsername: $("#authUsername"),
  authDisplayName: $("#authDisplayName"),
  authPassword: $("#authPassword"),
  authRole: $("#authRole"),
  authSubmit: $("#authSubmit")
};

const audio = new Audio();
audio.preload = "metadata";
audio.volume = Number(dom.volume.value);

let db;
let tracks = [];
let currentTrackId = "blue-hour";
let queue = [];
let queueIndex = 0;
let activeChart = "day";
let activePlaylistId = null;
let rafId = 0;
let toastTimer = 0;
let searchTerm = "";
let selectedGenre = "all";
let isShuffle = false;
let authMode = "login";
const objectUrls = new Map();
let synthWorker = null;
let synthJobId = 0;
const synthJobs = new Map();
const cloud = {
  ready: false,
  enabled: false,
  modules: {},
  app: null,
  auth: null,
  firestore: null,
  storage: null
};

const state = {
  uploaded: [],
  playlists: [{ id: "fresh-favorites", name: "Fresh Favorites", trackIds: ["blue-hour", "wave-runner", "skyline-rush"] }],
  followedArtists: [],
  followedByUser: {},
  offlineTracks: [],
  genrePlays: {},
  trackPlays: {},
  accounts: [],
  currentAccountId: null,
  cloudAccountsLoaded: false,
  cloudArtists: {}
};

function loadLocalState() {
  try {
    const saved = JSON.parse(localStorage.getItem("bluepulse-state") || "{}");
    Object.assign(state, saved);
    if (!Array.isArray(state.playlists) || !state.playlists.length) {
      state.playlists = [{ id: "fresh-favorites", name: "Fresh Favorites", trackIds: ["blue-hour", "wave-runner", "skyline-rush"] }];
    }
    ensureAuthState();
  } catch {
    ensureAuthState();
    showToast("Không đọc được dữ liệu cục bộ, đã khởi tạo lại.");
  }
}

function saveLocalState() {
  localStorage.setItem("bluepulse-state", JSON.stringify(state));
}

function ensureAuthState() {
  if (!Array.isArray(state.accounts)) state.accounts = [];
  demoAccounts.forEach((demo) => {
    if (!state.accounts.some((account) => normalizeUsername(account.username) === demo.username)) {
      state.accounts.push({ ...demo });
    }
  });
  if (!state.followedByUser || Array.isArray(state.followedByUser)) state.followedByUser = {};
  if (Array.isArray(state.followedArtists) && state.followedArtists.length && !state.followedByUser["user-demo"]) {
    state.followedByUser["user-demo"] = [...new Set(state.followedArtists)];
  }
  state.followedArtists = [];
  if (!state.accounts.some((account) => account.id === state.currentAccountId)) {
    state.currentAccountId = null;
  }
}

function normalizeUsername(value) {
  return String(value || "").trim().toLowerCase();
}

function getCurrentAccount() {
  return state.accounts.find((account) => account.id === state.currentAccountId) || null;
}

function canUploadMusic() {
  return getCurrentAccount()?.role === "artist";
}

function getCurrentFollowList() {
  const account = getCurrentAccount();
  if (!account) return [];
  if (!Array.isArray(state.followedByUser[account.id])) state.followedByUser[account.id] = [];
  return state.followedByUser[account.id];
}

function isFollowing(artistName) {
  return getCurrentFollowList().includes(artistName);
}

function isCloudAccount(account = getCurrentAccount()) {
  return Boolean(cloud.ready && account?.cloud);
}

function toAuthEmail(value) {
  const clean = normalizeUsername(value);
  return clean.includes("@") ? clean : `${clean}@bluepulse.local`;
}

function safePathPart(value) {
  return String(value || "file")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-zA-Z0-9._-]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80) || "file";
}

function artistKey(artistName) {
  return safePathPart(artistName).toLowerCase();
}

async function initCloud() {
  const config = window.BLUEPULSE_FIREBASE_CONFIG;
  const shouldEnable = Boolean(window.BLUEPULSE_CLOUD_ENABLED && config?.apiKey && config?.projectId && config?.storageBucket);
  cloud.enabled = shouldEnable;
  if (!shouldEnable) return false;

  try {
    const [appMod, authMod, firestoreMod, storageMod] = await Promise.all([
      import(`https://www.gstatic.com/firebasejs/${FIREBASE_SDK_VERSION}/firebase-app.js`),
      import(`https://www.gstatic.com/firebasejs/${FIREBASE_SDK_VERSION}/firebase-auth.js`),
      import(`https://www.gstatic.com/firebasejs/${FIREBASE_SDK_VERSION}/firebase-firestore.js`),
      import(`https://www.gstatic.com/firebasejs/${FIREBASE_SDK_VERSION}/firebase-storage.js`)
    ]);
    cloud.modules = { appMod, authMod, firestoreMod, storageMod };
    cloud.app = appMod.initializeApp(config);
    cloud.auth = authMod.getAuth(cloud.app);
    cloud.firestore = firestoreMod.getFirestore(cloud.app);
    cloud.storage = storageMod.getStorage(cloud.app);
    cloud.ready = true;

    authMod.onAuthStateChanged(cloud.auth, async (user) => {
      if (user) {
        await loadCloudUser(user);
        await Promise.all([syncCloudCatalog(), syncCloudAdminAccounts()]);
      } else if (state.accounts.some((account) => account.id === state.currentAccountId && account.cloud)) {
        state.currentAccountId = null;
      }
      hydrateTracks();
      saveLocalState();
      renderAll();
    });

    await syncCloudCatalog();
    return true;
  } catch (error) {
    cloud.ready = false;
    cloud.enabled = false;
    showToast("Không kết nối được Firebase, app đang chạy local.");
    return false;
  }
}

async function loadCloudUser(user) {
  if (!cloud.ready || !user) return null;
  const { doc, getDoc, setDoc, serverTimestamp } = cloud.modules.firestoreMod;
  const userRef = doc(cloud.firestore, "users", user.uid);
  let snap = await getDoc(userRef);
  if (!snap.exists()) {
    await setDoc(userRef, {
      uid: user.uid,
      email: user.email,
      displayName: user.displayName || user.email?.split("@")[0] || "Listener",
      role: "user",
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp()
    }, { merge: true });
    snap = await getDoc(userRef);
  }
  const data = snap.data();
  const account = {
    id: user.uid,
    username: data.email || user.email || user.uid,
    displayName: data.displayName || user.displayName || "Listener",
    role: data.role === "admin" ? "admin" : data.role === "artist" ? "artist" : "user",
    cloud: true,
    createdAt: data.createdAt?.toMillis?.() || Date.now()
  };
  const index = state.accounts.findIndex((item) => item.id === account.id);
  if (index >= 0) state.accounts[index] = { ...state.accounts[index], ...account };
  else state.accounts.push(account);
  state.currentAccountId = account.id;
  await syncCloudFollows(account.id);
  await syncCloudPlaylists(account.id);
  return account;
}

async function syncCloudFollows(uid) {
  if (!cloud.ready || !uid) return;
  const { collection, getDocs } = cloud.modules.firestoreMod;
  const snap = await getDocs(collection(cloud.firestore, "users", uid, "follows"));
  state.followedByUser[uid] = snap.docs.map((docSnap) => docSnap.data().artistName).filter(Boolean);
}

async function syncCloudPlaylists(uid) {
  if (!cloud.ready || !uid) return;
  const { collection, getDocs } = cloud.modules.firestoreMod;
  const snap = await getDocs(collection(cloud.firestore, "users", uid, "playlists"));
  const cloudPlaylists = snap.docs.map((docSnap) => {
    const data = docSnap.data();
    return {
      id: docSnap.id,
      name: data.name || "Playlist",
      trackIds: Array.isArray(data.trackIds) ? data.trackIds : [],
      cloud: true
    };
  });
  if (cloudPlaylists.length) state.playlists = cloudPlaylists;
}

async function syncCloudCatalog() {
  if (!cloud.ready) return;
  const { collection, getDocs, query, where } = cloud.modules.firestoreMod;
  const snap = await getDocs(query(collection(cloud.firestore, "tracks"), where("status", "==", "published")));
  const cloudTracks = snap.docs
    .map((docSnap) => ({ id: docSnap.id, ...docSnap.data() }))
    .filter((track) => track.status === "published")
    .map((track) => ({
      id: track.id,
      title: track.title || "Untitled",
      artist: track.artistName || track.artist || "Unknown Artist",
      artistId: track.artistId || artistKey(track.artistName || track.artist),
      genre: track.genre || "Pop",
      bpm: track.bpm || 100,
      duration: track.duration || 180,
      seed: track.seed || Math.floor(Math.random() * 1000),
      color: track.color || pickUploadColor(track.genre || "Pop"),
      rank: track.rank || { day: 50, week: 50, month: 50, year: 50 },
      plays: track.playCount || 0,
      source: "cloud",
      storagePath: track.storagePath,
      streamUrl: track.streamUrl,
      fileName: track.fileName,
      artistAccountId: track.artistId,
      createdAt: track.createdAt?.toMillis?.() || Date.now()
    }));
  state.uploaded = state.uploaded.filter((track) => track.source !== "cloud");
  state.uploaded.push(...cloudTracks);
  await syncCloudArtists();
}

async function syncCloudArtists() {
  if (!cloud.ready) return;
  const { collection, getDocs } = cloud.modules.firestoreMod;
  try {
    const snap = await getDocs(collection(cloud.firestore, "artists"));
    state.cloudArtists = {};
    snap.docs.forEach((docSnap) => {
      const data = docSnap.data();
      state.cloudArtists[docSnap.id] = {
        id: docSnap.id,
        displayName: data.displayName || docSnap.id,
        followerCount: Math.max(0, data.followerCount || 0),
        ownerUid: data.ownerUid || docSnap.id
      };
    });
  } catch {
    state.cloudArtists = {};
  }
}

async function syncCloudAdminAccounts() {
  const account = getCurrentAccount();
  if (!cloud.ready || account?.role !== "admin") return;
  const { collection, getDocs } = cloud.modules.firestoreMod;
  try {
    const snap = await getDocs(collection(cloud.firestore, "users"));
    state.accounts = state.accounts.filter((item) => !item.cloud);
    snap.docs.forEach((docSnap) => {
      const data = docSnap.data();
      state.accounts.push({
        id: docSnap.id,
        username: data.email || docSnap.id,
        displayName: data.displayName || data.email || docSnap.id,
        role: data.role === "admin" ? "admin" : data.role === "artist" ? "artist" : "user",
        cloud: true,
        createdAt: data.createdAt?.toMillis?.() || Date.now()
      });
    });
    state.cloudAccountsLoaded = true;
  } catch {
    state.cloudAccountsLoaded = false;
  }
}

async function syncPlaylistToCloud(playlist) {
  const account = getCurrentAccount();
  if (!isCloudAccount(account) || !playlist) return;
  const { doc, setDoc, serverTimestamp } = cloud.modules.firestoreMod;
  await setDoc(doc(cloud.firestore, "users", account.id, "playlists", playlist.id), {
    name: playlist.name,
    trackIds: playlist.trackIds,
    updatedAt: serverTimestamp()
  }, { merge: true });
}

function openDb() {
  return new Promise((resolve, reject) => {
    if (!("indexedDB" in window)) {
      resolve(null);
      return;
    }
    const request = indexedDB.open(DB_NAME, DB_VERSION);
    request.onupgradeneeded = () => {
      const database = request.result;
      if (!database.objectStoreNames.contains("uploads")) database.createObjectStore("uploads", { keyPath: "id" });
      if (!database.objectStoreNames.contains("offline")) database.createObjectStore("offline", { keyPath: "id" });
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

function dbPut(storeName, value) {
  if (!db) return Promise.resolve();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(storeName, "readwrite");
    tx.objectStore(storeName).put(value);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

function dbGet(storeName, id) {
  if (!db) return Promise.resolve(null);
  return new Promise((resolve, reject) => {
    const tx = db.transaction(storeName, "readonly");
    const request = tx.objectStore(storeName).get(id);
    request.onsuccess = () => resolve(request.result || null);
    request.onerror = () => reject(request.error);
  });
}

function hydrateTracks() {
  tracks = [...seedTracks, ...state.uploaded];
  const knownGenres = [...new Set([...GENRES, ...tracks.map((track) => track.genre)])];
  renderGenreOptions(knownGenres);
}

function renderGenreOptions(genres) {
  const current = dom.genreFilter.value || selectedGenre;
  dom.genreFilter.replaceChildren(new Option("Tất cả", "all"));
  dom.uploadGenre.replaceChildren();
  genres.forEach((genre) => {
    dom.genreFilter.append(new Option(genre, genre));
    dom.uploadGenre.append(new Option(genre, genre));
  });
  dom.genreFilter.value = genres.includes(current) ? current : "all";
  dom.uploadGenre.value = "V-Pop";
}

function byId(id) {
  return tracks.find((track) => track.id === id) || tracks[0];
}

function uniqueArtists() {
  const map = new Map();
  tracks.forEach((track) => {
    if (!map.has(track.artist)) {
      map.set(track.artist, { name: track.artist, genres: new Set(), tracks: 0, plays: 0 });
    }
    const artist = map.get(track.artist);
    artist.genres.add(track.genre);
    artist.tracks += 1;
    artist.plays += track.plays || 0;
  });
  return [...map.values()].map((artist) => ({ ...artist, genres: [...artist.genres] }));
}

function artistDirectory() {
  const map = new Map(uniqueArtists().map((artist) => [artist.name, artist]));
  state.accounts
    .filter((account) => account.role === "artist")
    .forEach((account) => {
      if (!map.has(account.displayName)) {
        map.set(account.displayName, { name: account.displayName, genres: [], tracks: 0, plays: 0 });
      }
    });
  return [...map.values()].map((artist) => ({
    ...artist,
    followers: getArtistFollowerCount(artist.name)
  }));
}

function getArtistFollowerCount(artistName) {
  const cloudArtist = Object.values(state.cloudArtists || {}).find((artist) => artist.displayName === artistName);
  if (cloudArtist) return cloudArtist.followerCount;
  const dynamic = Object.values(state.followedByUser || {}).reduce((count, list) => {
    return count + (Array.isArray(list) && list.includes(artistName) ? 1 : 0);
  }, 0);
  return (cloudArtist?.followerCount || baseFollowers[artistName] || 0) + dynamic;
}

function formatTime(seconds) {
  if (!Number.isFinite(seconds)) return "0:00";
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60).toString().padStart(2, "0");
  return `${mins}:${secs}`;
}

function formatPlays(value) {
  if (value >= 1000000) return `${(value / 1000000).toFixed(1)}M`;
  if (value >= 1000) return `${Math.round(value / 1000)}K`;
  return String(value);
}

function iconButton(iconId, label, className = "icon-button") {
  const button = document.createElement("button");
  button.className = className;
  button.type = "button";
  button.setAttribute("aria-label", label);
  button.innerHTML = `<svg><use href="#${iconId}"></use></svg>`;
  return button;
}

function drawCover(canvas, track, scale = 1) {
  if (!canvas || !track) return;
  const ctx = canvas.getContext("2d");
  const { width, height } = canvas;
  const colors = track.color || ["#1283ff", "#33d7ff", "#44e3b2"];
  const gradient = ctx.createLinearGradient(0, 0, width, height);
  gradient.addColorStop(0, colors[0]);
  gradient.addColorStop(0.52, colors[1]);
  gradient.addColorStop(1, colors[2]);
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, width, height);

  ctx.globalAlpha = 0.2;
  ctx.fillStyle = "#06111f";
  for (let x = -height; x < width + height; x += 34 * scale) {
    ctx.save();
    ctx.translate(x, 0);
    ctx.rotate(-0.45);
    ctx.fillRect(0, 0, 12 * scale, height * 1.8);
    ctx.restore();
  }

  ctx.globalAlpha = 0.9;
  ctx.strokeStyle = "rgba(255,255,255,0.72)";
  ctx.lineWidth = Math.max(2, 4 * scale);
  ctx.beginPath();
  const base = height * 0.58;
  const amp = height * 0.12;
  for (let x = 0; x <= width; x += 8 * scale) {
    const y = base + Math.sin((x + track.seed * 13) / (22 * scale)) * amp + Math.sin(x / (11 * scale)) * amp * 0.32;
    if (x === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.stroke();

  ctx.globalAlpha = 0.92;
  ctx.fillStyle = "rgba(6,17,31,0.42)";
  ctx.fillRect(0, height * 0.72, width, height * 0.28);

  ctx.fillStyle = "#eef8ff";
  ctx.font = `800 ${Math.max(14, width * 0.09)}px Inter, sans-serif`;
  ctx.textBaseline = "bottom";
  const initials = track.title.split(/\s+/).slice(0, 2).map((part) => part[0]).join("").toUpperCase();
  ctx.fillText(initials, width * 0.08, height * 0.9);

  ctx.globalAlpha = 1;
}

function createCover(track, size = 104) {
  const canvas = document.createElement("canvas");
  canvas.className = size < 52 ? "stack-cover" : "track-cover";
  canvas.width = size * 2;
  canvas.height = size * 2;
  drawCover(canvas, track, size / 52);
  return canvas;
}

function makeTrackRow(track, options = {}) {
  const row = document.createElement("article");
  row.className = "track-row";
  row.dataset.trackId = track.id;
  row.append(createCover(track, 52));

  const info = document.createElement("div");
  info.className = "track-info";
  info.innerHTML = `<strong>${escapeHtml(track.title)}</strong><div class="track-meta"><span>${escapeHtml(track.artist)}</span><span>${escapeHtml(track.genre)}</span><span>${formatTime(track.duration)}</span></div>`;
  row.append(info);

  const actions = document.createElement("div");
  actions.className = "track-actions";
  const play = iconButton("i-play", `Phát ${track.title}`);
  play.addEventListener("click", () => playFromList(track.id, options.contextTracks || getFilteredTracks()));
  const add = iconButton("i-plus", `Thêm ${track.title} vào playlist`);
  add.addEventListener("click", () => addToActivePlaylist(track.id));
  const offline = iconButton("i-download", `Lưu ${track.title} offline`);
  offline.classList.toggle("active", state.offlineTracks.includes(track.id) || track.source === "upload");
  offline.addEventListener("click", () => cacheOffline(track.id));
  const follow = iconButton("i-heart", `Follow ${track.artist}`);
  follow.classList.toggle("active", isFollowing(track.artist));
  follow.addEventListener("click", () => toggleFollow(track.artist));
  actions.append(play, add, offline, follow);
  row.append(actions);

  return row;
}

function makeStackRow(track, trailing = "") {
  const row = document.createElement("article");
  row.className = "stack-row";
  row.dataset.trackId = track.id;
  row.append(createCover(track, 44));
  const info = document.createElement("div");
  info.innerHTML = `<strong>${escapeHtml(track.title)}</strong><span>${escapeHtml(track.artist)} • ${escapeHtml(track.genre)}</span>`;
  row.append(info);
  const play = iconButton("i-play", `Phát ${track.title}`);
  play.addEventListener("click", () => playFromList(track.id, queue.length ? queue.map(byId) : tracks));
  row.append(trailing ? Object.assign(document.createElement("span"), { className: "trend", textContent: trailing }) : play);
  return row;
}

function getFilteredTracks() {
  const term = searchTerm.trim().toLowerCase();
  return tracks.filter((track) => {
    const genreMatch = selectedGenre === "all" || track.genre === selectedGenre;
    const searchMatch = !term || `${track.title} ${track.artist} ${track.genre}`.toLowerCase().includes(term);
    return genreMatch && searchMatch;
  });
}

function renderTrackList() {
  const filtered = getFilteredTracks();
  const fragment = document.createDocumentFragment();
  filtered.forEach((track) => fragment.append(makeTrackRow(track, { contextTracks: filtered })));
  dom.trackList.replaceChildren(fragment.children.length ? fragment : empty("Không có bài hát phù hợp."));
}

function renderRecommendations() {
  const genres = Object.entries(state.genrePlays).sort((a, b) => b[1] - a[1]).map(([genre]) => genre);
  const targetGenres = genres.length ? genres.slice(0, 3) : ["V-Pop", "EDM", "Pop"];
  const recommended = tracks
    .filter((track) => targetGenres.includes(track.genre))
    .sort((a, b) => (state.trackPlays[b.id] || 0) - (state.trackPlays[a.id] || 0) || (b.plays || 0) - (a.plays || 0))
    .slice(0, 4);
  dom.tasteLabel.textContent = targetGenres.join(" / ");
  const fragment = document.createDocumentFragment();
  recommended.forEach((track) => fragment.append(makeStackRow(track)));
  dom.recommendations.replaceChildren(fragment);
}

function renderCharts() {
  const ranked = [...tracks].sort((a, b) => (a.rank?.[activeChart] || 999) - (b.rank?.[activeChart] || 999) || (b.plays || 0) - (a.plays || 0)).slice(0, 10);
  const fragment = document.createDocumentFragment();
  ranked.forEach((track, index) => {
    const row = document.createElement("article");
    row.className = "chart-row";
    row.dataset.trackId = track.id;
    const rank = document.createElement("div");
    rank.className = "rank";
    rank.textContent = String(index + 1).padStart(2, "0");
    row.append(rank, createCover(track, 44));
    const info = document.createElement("div");
    info.className = "track-info";
    info.innerHTML = `<strong>${escapeHtml(track.title)}</strong><div class="track-meta"><span>${escapeHtml(track.artist)}</span><span>${formatPlays((track.plays || 0) + (state.trackPlays[track.id] || 0) * 1200)} lượt nghe</span></div>`;
    row.append(info);
    const trend = document.createElement("button");
    trend.className = "small-action";
    trend.type = "button";
    trend.textContent = "Phát";
    trend.addEventListener("click", () => playFromList(track.id, ranked));
    row.append(trend);
    fragment.append(row);
  });
  dom.chartList.replaceChildren(fragment);
}

function renderPlaylists() {
  if (!activePlaylistId || !state.playlists.some((playlist) => playlist.id === activePlaylistId)) {
    activePlaylistId = state.playlists[0]?.id || null;
  }
  const tabs = document.createDocumentFragment();
  state.playlists.forEach((playlist) => {
    const chip = document.createElement("button");
    chip.className = `playlist-chip${playlist.id === activePlaylistId ? " active" : ""}`;
    chip.type = "button";
    chip.textContent = `${playlist.name} (${playlist.trackIds.length})`;
    chip.addEventListener("click", () => {
      activePlaylistId = playlist.id;
      renderPlaylists();
    });
    tabs.append(chip);
  });
  dom.playlistTabs.replaceChildren(tabs);

  const active = state.playlists.find((playlist) => playlist.id === activePlaylistId);
  const listTracks = active ? active.trackIds.map(byId).filter(Boolean) : [];
  const fragment = document.createDocumentFragment();
  listTracks.forEach((track) => fragment.append(makeTrackRow(track, { contextTracks: listTracks })));
  dom.playlistTracks.replaceChildren(fragment.children.length ? fragment : empty("Playlist đang trống."));
}

function renderQueue() {
  const fragment = document.createDocumentFragment();
  queue.slice(queueIndex, queueIndex + 6).forEach((trackId, index) => {
    const track = byId(trackId);
    fragment.append(makeStackRow(track, index === 0 ? "now" : `+${index}`));
  });
  dom.queueList.replaceChildren(fragment.children.length ? fragment : empty("Chưa có hàng chờ."));
  dom.queueCount.textContent = `${queue.length} bài`;
}

function renderArtists() {
  const artists = artistDirectory().sort((a, b) => b.followers - a.followers);
  const fragment = document.createDocumentFragment();
  artists.forEach((artist) => {
    const card = document.createElement("article");
    card.className = "artist-card";
    const avatar = document.createElement("div");
    avatar.className = "artist-avatar";
    avatar.textContent = artist.name.split(/\s+/).map((part) => part[0]).slice(0, 2).join("").toUpperCase();
    const info = document.createElement("div");
    const genreText = artist.genres.length ? artist.genres.map(escapeHtml).join(", ") : "Chưa đăng nhạc";
    info.innerHTML = `<strong>${escapeHtml(artist.name)}</strong><span>${formatPlays(artist.followers)} follow • ${artist.tracks} bài • ${genreText}</span>`;
    const follow = iconButton("i-heart", `Follow ${artist.name}`);
    follow.classList.toggle("active", isFollowing(artist.name));
    follow.addEventListener("click", () => toggleFollow(artist.name));
    card.append(avatar, info, follow);
    fragment.append(card);
  });
  dom.artistGrid.replaceChildren(fragment);
  dom.followCount.textContent = `${getCurrentFollowList().length} đang follow`;
}

function renderHero() {
  const track = byId(currentTrackId);
  drawCover(dom.heroCover, track, 4);
  dom.heroTitle.textContent = track.title;
  dom.heroMeta.textContent = `${track.artist} • ${track.genre} • ${track.bpm || 100} BPM`;
}

function renderPlayer() {
  const track = byId(currentTrackId);
  drawCover(dom.playerCover, track, 1);
  dom.playerTitle.textContent = track.title;
  dom.playerArtist.textContent = `${track.artist} • ${track.genre}`;
  dom.duration.textContent = formatTime(audio.duration || track.duration);
  dom.playPause.innerHTML = `<svg><use href="#${audio.paused ? "i-play" : "i-pause"}"></use></svg>`;
  dom.heroPlay.innerHTML = `<svg><use href="#${audio.paused ? "i-play" : "i-pause"}"></use></svg>`;
  dom.downloadCurrent.classList.toggle("active", state.offlineTracks.includes(track.id) || track.source === "upload");
}

function renderAccount() {
  const account = getCurrentAccount();
  dom.accountName.textContent = account ? account.displayName : "Khách";
  dom.accountRole.textContent = account ? ROLE_LABELS[account.role] : "Chưa đăng nhập";
  dom.cloudStatus.textContent = cloud.ready ? "Cloud sync" : "Local mode";
  dom.authOpen.hidden = Boolean(account);
  dom.logoutButton.hidden = !account;
  dom.admin.hidden = account?.role !== "admin";
  dom.adminNavLink.hidden = account?.role !== "admin";

  const uploadAllowed = canUploadMusic();
  dom.uploadPanel.classList.toggle("locked", !uploadAllowed);
  dom.uploadArtist.readOnly = uploadAllowed;
  if (uploadAllowed) {
    dom.uploadArtist.value = account.displayName;
    dom.uploadGate.textContent = "Nhạc tải lên sẽ gắn với tài khoản nghệ sĩ hiện tại.";
  } else if (account?.role === "admin") {
    dom.uploadGate.textContent = "Admin quản trị hệ thống; hãy dùng tài khoản nghệ sĩ để đăng nhạc.";
  } else if (account) {
    dom.uploadGate.textContent = "Tài khoản người dùng chỉ nghe nhạc, follow và tạo playlist.";
  } else {
    dom.uploadGate.textContent = "Đăng nhập hoặc đăng ký tài khoản nghệ sĩ để đăng nhạc.";
  }
}

function renderAdmin() {
  const account = getCurrentAccount();
  if (account?.role !== "admin") return;

  const artistAccountNames = new Set(state.accounts.filter((item) => item.role === "artist").map((item) => item.displayName));
  const artists = artistDirectory()
    .filter((artist) => artistAccountNames.has(artist.name))
    .sort((a, b) => b.followers - a.followers);
  const rankFragment = document.createDocumentFragment();
  artists.forEach((artist, index) => {
    const row = document.createElement("article");
    row.className = "chart-row";
    const rank = document.createElement("div");
    rank.className = "rank";
    rank.textContent = String(index + 1).padStart(2, "0");
    const avatar = document.createElement("div");
    avatar.className = "artist-avatar";
    avatar.textContent = artist.name.split(/\s+/).map((part) => part[0]).slice(0, 2).join("").toUpperCase();
    const info = document.createElement("div");
    info.className = "track-info";
    info.innerHTML = `<strong>${escapeHtml(artist.name)}</strong><div class="track-meta"><span>${formatPlays(artist.followers)} follow</span><span>${artist.tracks} bài</span></div>`;
    const trend = document.createElement("span");
    trend.className = "trend";
    trend.textContent = artist.genres.length ? artist.genres[0] : "artist";
    row.append(rank, avatar, info, trend);
    rankFragment.append(row);
  });
  dom.adminArtistRank.replaceChildren(rankFragment);

  const accountFragment = document.createDocumentFragment();
  state.accounts.forEach((item) => {
    const row = document.createElement("article");
    row.className = "stack-row";
    const avatar = document.createElement("div");
    avatar.className = "artist-avatar";
    avatar.textContent = item.displayName.split(/\s+/).map((part) => part[0]).slice(0, 2).join("").toUpperCase();
    const info = document.createElement("div");
    info.innerHTML = `<strong>${escapeHtml(item.displayName)}</strong><span>@${escapeHtml(item.username)} • ${ROLE_LABELS[item.role]}</span>`;
    const tag = document.createElement("span");
    tag.className = "trend";
    tag.textContent = item.role;
    row.append(avatar, info, tag);
    accountFragment.append(row);
  });
  dom.adminAccountList.replaceChildren(accountFragment);
  const artistAccounts = state.accounts.filter((item) => item.role === "artist").length;
  dom.adminSummary.textContent = `${artistAccounts} tài khoản nghệ sĩ • ${state.accounts.length} tài khoản`;
}

function renderCounts() {
  const uploadCount = state.uploaded.length;
  const account = getCurrentAccount();
  const ownUploadCount = account ? state.uploaded.filter((track) => track.artistAccountId === account.id).length : 0;
  dom.uploadStatus.textContent = canUploadMusic() ? `${ownUploadCount} bài của bạn` : (uploadCount ? `${uploadCount} bài đã tải lên` : "MP3, WAV, OGG");
  dom.downloadCount.textContent = String(new Set([...state.offlineTracks, ...state.uploaded.map((track) => track.id)]).size);
}

function renderAll() {
  renderAccount();
  renderHero();
  renderTrackList();
  renderRecommendations();
  renderCharts();
  renderPlaylists();
  renderQueue();
  renderArtists();
  renderAdmin();
  renderPlayer();
  renderCounts();
}

function empty(text) {
  const node = document.createElement("div");
  node.className = "empty-state";
  node.textContent = text;
  return node;
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

async function getTrackBlob(track) {
  const offline = await dbGet("offline", track.id);
  if (offline?.blob) return offline.blob;

  if (track.source === "cloud" && track.streamUrl) {
    const response = await fetch(track.streamUrl);
    if (!response.ok) throw new Error("Không tải được nhạc từ cloud.");
    return response.blob();
  }

  if (track.source === "upload") {
    const upload = await dbGet("uploads", track.id);
    if (upload?.blob) return upload.blob;
    throw new Error("File upload không còn trong cache.");
  }

  return synthesizeTrack(track);
}

async function getTrackUrl(track) {
  if (track.source === "cloud" && track.streamUrl && !state.offlineTracks.includes(track.id)) {
    return track.streamUrl;
  }
  if (objectUrls.has(track.id) && !state.offlineTracks.includes(track.id)) return objectUrls.get(track.id);
  const blob = await getTrackBlob(track);
  if (objectUrls.has(track.id)) URL.revokeObjectURL(objectUrls.get(track.id));
  const url = URL.createObjectURL(blob);
  objectUrls.set(track.id, url);
  return url;
}

async function playFromList(trackId, contextTracks = tracks) {
  const list = contextTracks.length ? contextTracks : tracks;
  const ids = list.map((track) => track.id);
  const start = Math.max(0, ids.indexOf(trackId));
  const nextQueue = isShuffle ? shuffleIds(ids, trackId) : ids;
  queue = nextQueue;
  queueIndex = Math.max(0, nextQueue.indexOf(trackId));
  if (queueIndex < 0) queueIndex = start;
  await playTrack(trackId);
}

async function playTrack(trackId) {
  const track = byId(trackId);
  if (!track) return;
  currentTrackId = track.id;
  renderHero();
  renderQueue();
  setLoading(true);
  try {
    const url = await getTrackUrl(track);
    if (audio.src !== url) audio.src = url;
    await audio.play();
    recordPlay(track);
    renderPlayer();
    renderRecommendations();
    renderCharts();
    saveLocalState();
    startProgress();
  } catch (error) {
    showToast(error.message || "Trình duyệt chưa cho phép phát bài này.");
  } finally {
    setLoading(false);
  }
}

function recordPlay(track) {
  state.genrePlays[track.genre] = (state.genrePlays[track.genre] || 0) + 1;
  state.trackPlays[track.id] = (state.trackPlays[track.id] || 0) + 1;
  recordCloudPlay(track);
}

async function recordCloudPlay(track) {
  if (!cloud.ready || track.source !== "cloud") return;
  const account = getCurrentAccount();
  const { doc, collection, addDoc, updateDoc, increment, serverTimestamp } = cloud.modules.firestoreMod;
  try {
    await Promise.all([
      updateDoc(doc(cloud.firestore, "tracks", track.id), {
        playCount: increment(1),
        lastPlayedAt: serverTimestamp()
      }),
      addDoc(collection(cloud.firestore, "tracks", track.id, "listenEvents"), {
        uid: account?.id || null,
        genre: track.genre,
        playedAt: serverTimestamp()
      })
    ]);
  } catch {
    // Analytics writes are best effort so playback never blocks.
  }
}

function setLoading(isLoading) {
  dom.playerTitle.classList.toggle("loading", isLoading);
  if (isLoading) dom.playerTitle.textContent = "Đang nạp...";
}

function togglePlayPause() {
  if (!audio.src) {
    playFromList(currentTrackId, tracks);
    return;
  }
  if (audio.paused) {
    audio.play().then(() => {
      renderPlayer();
      startProgress();
    }).catch(() => showToast("Không thể phát âm thanh."));
  } else {
    audio.pause();
    renderPlayer();
  }
}

function playNext() {
  if (!queue.length) {
    playFromList(currentTrackId, tracks);
    return;
  }
  queueIndex = (queueIndex + 1) % queue.length;
  playTrack(queue[queueIndex]);
}

function shuffleIds(ids, currentId) {
  const rest = ids.filter((id) => id !== currentId);
  for (let i = rest.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [rest[i], rest[j]] = [rest[j], rest[i]];
  }
  return [currentId, ...rest];
}

function startProgress() {
  cancelAnimationFrame(rafId);
  const tick = () => {
    const duration = audio.duration || byId(currentTrackId)?.duration || 0;
    const current = audio.currentTime || 0;
    dom.currentTime.textContent = formatTime(current);
    dom.duration.textContent = formatTime(duration);
    dom.progress.value = duration ? String(Math.round((current / duration) * 1000)) : "0";
    if (!audio.paused) rafId = requestAnimationFrame(tick);
  };
  rafId = requestAnimationFrame(tick);
}

function addToActivePlaylist(trackId) {
  if (!state.playlists.length) {
    state.playlists.push({ id: makeId("playlist"), name: "Playlist mới", trackIds: [] });
    activePlaylistId = state.playlists[0].id;
  }
  const playlist = state.playlists.find((item) => item.id === activePlaylistId) || state.playlists[0];
  if (!playlist.trackIds.includes(trackId)) {
    playlist.trackIds.push(trackId);
    saveLocalState();
    renderPlaylists();
    syncPlaylistToCloud(playlist).catch(() => showToast("Playlist đã lưu local, chưa đồng bộ cloud."));
    showToast(`Đã thêm vào ${playlist.name}.`);
  } else {
    showToast("Bài này đã có trong playlist.");
  }
}

function createPlaylist(name) {
  const clean = name.trim();
  if (!clean) return;
  const playlist = { id: makeId("playlist"), name: clean.slice(0, 42), trackIds: [] };
  state.playlists.push(playlist);
  activePlaylistId = playlist.id;
  saveLocalState();
  syncPlaylistToCloud(playlist).catch(() => showToast("Playlist đã tạo local, chưa đồng bộ cloud."));
  renderPlaylists();
  dom.playlistName.value = "";
}

function toggleFollow(artistName) {
  const account = getCurrentAccount();
  if (!account) {
    openAuth("login");
    showToast("Đăng nhập để follow nghệ sĩ.");
    return;
  }
  if (account.role === "artist" && account.displayName === artistName) {
    showToast("Nghệ sĩ không cần follow chính mình.");
    return;
  }
  const follows = getCurrentFollowList();
  const index = follows.indexOf(artistName);
  if (index >= 0) {
    follows.splice(index, 1);
  } else {
    follows.push(artistName);
  }
  saveLocalState();
  renderTrackList();
  renderArtists();
  renderAdmin();
  syncCloudFollow(artistName, index < 0).catch(() => showToast("Follow đã lưu local, chưa đồng bộ cloud."));
}

async function syncCloudFollow(artistName, shouldFollow) {
  const account = getCurrentAccount();
  if (!isCloudAccount(account)) return;
  const { doc, setDoc, deleteDoc, serverTimestamp, increment } = cloud.modules.firestoreMod;
  const id = artistKey(artistName);
  const followRef = doc(cloud.firestore, "users", account.id, "follows", id);
  const artistRef = doc(cloud.firestore, "artists", id);
  if (shouldFollow) {
    await Promise.all([
      setDoc(followRef, { artistId: id, artistName, followedAt: serverTimestamp() }),
      setDoc(artistRef, { displayName: artistName, followerCount: increment(1), updatedAt: serverTimestamp() }, { merge: true })
    ]);
  } else {
    await Promise.all([
      deleteDoc(followRef),
      setDoc(artistRef, { displayName: artistName, followerCount: increment(-1), updatedAt: serverTimestamp() }, { merge: true })
    ]);
  }
}

async function cacheOffline(trackId) {
  const track = byId(trackId);
  if (!track) return;
  if (track.source === "upload") {
    if (!state.offlineTracks.includes(track.id)) state.offlineTracks.push(track.id);
    saveLocalState();
    renderAll();
    showToast("File upload đã sẵn sàng offline.");
    return;
  }
  setLoading(true);
  try {
    const blob = await synthesizeTrack(track);
    await dbPut("offline", { id: track.id, blob, savedAt: Date.now() });
    if (!state.offlineTracks.includes(track.id)) state.offlineTracks.push(track.id);
    saveLocalState();
    renderAll();
    showToast("Đã lưu bài để nghe offline.");
  } catch {
    showToast("Không lưu được offline trên trình duyệt này.");
  } finally {
    setLoading(false);
  }
}

async function handleFiles(fileList) {
  if (!canUploadMusic()) {
    openAuth(getCurrentAccount() ? "register" : "login");
    showToast("Chỉ tài khoản nghệ sĩ mới được đăng nhạc.");
    return;
  }
  const files = [...fileList].filter((file) => file.type.startsWith("audio/"));
  if (!files.length) {
    showToast("Chọn file âm thanh hợp lệ.");
    return;
  }
  const account = getCurrentAccount();
  for (const file of files) {
    const id = makeId("upload");
    const title = file.name.replace(/\.[^/.]+$/, "").replaceAll("_", " ").slice(0, 64);
    const artist = account.displayName.slice(0, 48);
    const genre = dom.uploadGenre.value || "V-Pop";
    const duration = await readAudioDuration(file).catch(() => 180);
    const meta = {
      id,
      title,
      artist,
      genre,
      duration: Math.round(duration || 180),
      bpm: 100,
      seed: Math.floor(Math.random() * 1000),
      color: pickUploadColor(genre),
      rank: { day: 99, week: 99, month: 99, year: 99 },
      plays: 0,
      source: "upload",
      artistAccountId: account.id,
      fileName: file.name,
      fileType: file.type
    };
    if (isCloudAccount(account)) {
      const cloudTrack = await uploadCloudTrack(file, meta, account);
      state.uploaded.push(cloudTrack);
    } else {
      await dbPut("uploads", { id, blob: file, fileName: file.name, type: file.type, savedAt: Date.now() });
      if (!state.offlineTracks.includes(id)) state.offlineTracks.push(id);
      state.uploaded.push(meta);
    }
  }
  hydrateTracks();
  saveLocalState();
  renderAll();
  showToast(isCloudAccount(account) ? `Đã đăng ${files.length} bài lên cloud.` : `Đã tải lên ${files.length} bài.`);
}

async function uploadCloudTrack(file, meta, account) {
  const { doc, collection, setDoc, serverTimestamp } = cloud.modules.firestoreMod;
  const { ref, uploadBytes, getDownloadURL } = cloud.modules.storageMod;
  const trackRef = doc(collection(cloud.firestore, "tracks"));
  const fileName = safePathPart(file.name);
  const path = `artists/${account.id}/tracks/${trackRef.id}/source/${fileName}`;
  const fileRef = ref(cloud.storage, path);
  await uploadBytes(fileRef, file, {
    contentType: file.type || "audio/mpeg",
    customMetadata: {
      trackId: trackRef.id,
      artistId: account.id,
      uploadedBy: account.id
    }
  });
  const streamUrl = await getDownloadURL(fileRef);
  const cloudTrack = {
    ...meta,
    id: trackRef.id,
    source: "cloud",
    artistAccountId: account.id,
    artistId: account.id,
    storagePath: path,
    streamUrl,
    status: "published"
  };
  await Promise.all([
    setDoc(trackRef, {
      title: cloudTrack.title,
      artistId: account.id,
      artistName: account.displayName,
      genre: cloudTrack.genre,
      duration: cloudTrack.duration,
      bpm: cloudTrack.bpm,
      color: cloudTrack.color,
      seed: cloudTrack.seed,
      status: "published",
      storagePath: path,
      streamUrl,
      fileName: file.name,
      fileType: file.type || "audio/mpeg",
      playCount: 0,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp()
    }),
    setDoc(doc(cloud.firestore, "artists", account.id), {
      ownerUid: account.id,
      displayName: account.displayName,
      role: "artist",
      updatedAt: serverTimestamp()
    }, { merge: true })
  ]);
  return cloudTrack;
}

function readAudioDuration(file) {
  return new Promise((resolve, reject) => {
    const element = new Audio();
    const url = URL.createObjectURL(file);
    element.preload = "metadata";
    element.onloadedmetadata = () => {
      URL.revokeObjectURL(url);
      resolve(element.duration);
    };
    element.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error("Không đọc được metadata."));
    };
    element.src = url;
  });
}

function pickUploadColor(genre) {
  const palette = {
    Pop: ["#1283ff", "#ffd166", "#33d7ff"],
    EDM: ["#0b5bd3", "#33d7ff", "#44e3b2"],
    "Hip-hop": ["#064789", "#ff7f76", "#ffd166"],
    Indie: ["#0a2f61", "#ff7f76", "#f8f7ff"],
    "R&B": ["#0a2f61", "#b7a7ff", "#44e3b2"],
    "Lo-fi": ["#06111f", "#1283ff", "#96b5cf"],
    Rock: ["#071927", "#33d7ff", "#ff7f76"],
    "V-Pop": ["#0b5bd3", "#8fd3ff", "#ffd166"]
  };
  return palette[genre] || palette.Pop;
}

function synthesizeTrack(track) {
  const worker = getSynthWorker();
  if (!worker) return Promise.resolve(synthesizeTrackOnMain(track));

  return new Promise((resolve) => {
    const id = synthJobId += 1;
    const timer = setTimeout(() => {
      if (!synthJobs.has(id)) return;
      synthJobs.delete(id);
      resolve(synthesizeTrackOnMain(track));
    }, 6000);
    synthJobs.set(id, { resolve, timer, track });
    worker.postMessage({ id, track });
  });
}

function getSynthWorker() {
  if (!("Worker" in window) || !("Blob" in window) || !("URL" in window)) return null;
  if (synthWorker) return synthWorker;
  try {
    const code = `
      self.onmessage = (event) => {
        const { id, track } = event.data;
        try {
          const buffer = buildWaveBuffer(track);
          self.postMessage({ id, buffer }, [buffer]);
        } catch (error) {
          self.postMessage({ id, error: error.message || "synth failed" });
        }
      };
      ${buildWaveBuffer.toString()}
      ${writeString.toString()}
    `;
    const url = URL.createObjectURL(new Blob([code], { type: "text/javascript" }));
    synthWorker = new Worker(url);
    URL.revokeObjectURL(url);
    synthWorker.onmessage = (event) => {
      const { id, buffer, error } = event.data;
      const job = synthJobs.get(id);
      if (!job) return;
      clearTimeout(job.timer);
      synthJobs.delete(id);
      if (error) {
        job.resolve(synthesizeTrackOnMain(job.track));
        return;
      }
      job.resolve(new Blob([buffer], { type: "audio/wav" }));
    };
    synthWorker.onerror = () => {
      synthJobs.forEach((job) => {
        clearTimeout(job.timer);
        job.resolve(synthesizeTrackOnMain(job.track));
      });
      synthJobs.clear();
      synthWorker = null;
    };
    return synthWorker;
  } catch {
    synthWorker = null;
    return null;
  }
}

function synthesizeTrackOnMain(track) {
  return new Blob([buildWaveBuffer(track)], { type: "audio/wav" });
}

function buildWaveBuffer(track) {
  const sampleRate = 22050;
  const duration = Math.min(Math.max(track.duration || 32, 20), 48);
  const total = Math.floor(sampleRate * duration);
  const channels = 1;
  const bytesPerSample = 2;
  const buffer = new ArrayBuffer(44 + total * bytesPerSample);
  const view = new DataView(buffer);
  writeString(view, 0, "RIFF");
  view.setUint32(4, 36 + total * bytesPerSample, true);
  writeString(view, 8, "WAVE");
  writeString(view, 12, "fmt ");
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true);
  view.setUint16(22, channels, true);
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, sampleRate * channels * bytesPerSample, true);
  view.setUint16(32, channels * bytesPerSample, true);
  view.setUint16(34, 16, true);
  writeString(view, 36, "data");
  view.setUint32(40, total * bytesPerSample, true);

  const base = 110 * Math.pow(2, (track.seed % 12) / 12);
  const scale = [0, 3, 5, 7, 10, 12, 15, 17];
  const beat = 60 / (track.bpm || 100);
  let offset = 44;
  for (let i = 0; i < total; i += 1) {
    const t = i / sampleRate;
    const bar = Math.floor(t / (beat * 4));
    const step = Math.floor(t / (beat / 2)) % scale.length;
    const note = scale[(step + bar + track.seed) % scale.length];
    const freq = base * Math.pow(2, note / 12);
    const chord = base * Math.pow(2, scale[(bar + 2) % scale.length] / 12) * 0.5;
    const kick = Math.max(0, 1 - (t % beat) * 9) * Math.sin(2 * Math.PI * 58 * t);
    const hat = ((Math.sin(2 * Math.PI * 880 * t + track.seed) > 0.7 ? 1 : -1) * Math.max(0, 1 - (t % (beat / 2)) * 16)) * 0.035;
    const lead = Math.sin(2 * Math.PI * freq * t) * 0.28 + Math.sin(2 * Math.PI * freq * 2 * t) * 0.08;
    const pad = Math.sin(2 * Math.PI * chord * t) * 0.18 + Math.sin(2 * Math.PI * chord * 1.5 * t) * 0.08;
    const groove = Math.sin(2 * Math.PI * base * 0.25 * t) * 0.12;
    const fadeIn = Math.min(1, t / 1.2);
    const fadeOut = Math.min(1, (duration - t) / 1.2);
    const envelope = Math.max(0, Math.min(fadeIn, fadeOut));
    const sample = Math.max(-1, Math.min(1, (lead + pad + groove + kick * 0.18 + hat) * envelope));
    view.setInt16(offset, sample * 0x7fff, true);
    offset += 2;
  }
  return buffer;
}

function writeString(view, offset, value) {
  for (let i = 0; i < value.length; i += 1) {
    view.setUint8(offset + i, value.charCodeAt(i));
  }
}

function makeId(prefix) {
  if (crypto.randomUUID) return `${prefix}-${crypto.randomUUID()}`;
  const bytes = new Uint32Array(2);
  crypto.getRandomValues(bytes);
  return `${prefix}-${Date.now().toString(36)}-${bytes[0].toString(36)}${bytes[1].toString(36)}`;
}

function showToast(message) {
  clearTimeout(toastTimer);
  dom.toast.textContent = message;
  dom.toast.classList.add("show");
  toastTimer = setTimeout(() => dom.toast.classList.remove("show"), 2400);
}

function setAuthMode(mode) {
  authMode = mode;
  const isRegister = mode === "register";
  dom.authTitle.textContent = isRegister ? "Đăng ký tài khoản" : "Đăng nhập";
  dom.authSubmit.textContent = isRegister ? "Tạo tài khoản" : "Đăng nhập";
  dom.authUsername.placeholder = cloud.ready ? "Email hoặc tên đăng nhập" : "Tên đăng nhập";
  dom.authDisplayName.hidden = !isRegister;
  dom.authRole.hidden = !isRegister;
  dom.authPassword.autocomplete = isRegister ? "new-password" : "current-password";
  document.querySelectorAll(".auth-tabs .tab").forEach((tab) => {
    tab.classList.toggle("active", tab.dataset.authMode === mode);
  });
}

function openAuth(mode = "login") {
  setAuthMode(mode);
  dom.authOverlay.hidden = false;
  requestAnimationFrame(() => dom.authUsername.focus());
}

function closeAuth() {
  dom.authOverlay.hidden = true;
  dom.authForm.reset();
  dom.authRole.value = "user";
}

function submitAuth(event) {
  event.preventDefault();
  const username = normalizeUsername(dom.authUsername.value);
  const password = dom.authPassword.value;
  if (!username || !password) return;

  if (cloud.ready) {
    submitCloudAuth(username, password).catch((error) => {
      showToast(error.message || "Không đăng nhập được bằng Firebase.");
    });
    return;
  }

  if (authMode === "login") {
    const account = state.accounts.find((item) => normalizeUsername(item.username) === username && item.password === password);
    if (!account) {
      showToast("Sai tên đăng nhập hoặc mật khẩu.");
      return;
    }
    state.currentAccountId = account.id;
    saveLocalState();
    closeAuth();
    renderAll();
    showToast(`Đã đăng nhập ${account.displayName}.`);
    return;
  }

  if (state.accounts.some((item) => normalizeUsername(item.username) === username)) {
    showToast("Tên đăng nhập đã tồn tại.");
    return;
  }
  if (password.length < 4) {
    showToast("Mật khẩu cần ít nhất 4 ký tự.");
    return;
  }
  const displayName = dom.authDisplayName.value.trim().slice(0, 48);
  if (!displayName) {
    showToast("Nhập tên hiển thị hoặc nghệ danh.");
    return;
  }
  const account = {
    id: makeId("account"),
    username,
    password,
    displayName,
    role: dom.authRole.value === "artist" ? "artist" : "user",
    createdAt: Date.now()
  };
  state.accounts.push(account);
  state.currentAccountId = account.id;
  saveLocalState();
  closeAuth();
  hydrateTracks();
  renderAll();
  showToast(`Đã tạo tài khoản ${ROLE_LABELS[account.role]}.`);
}

async function submitCloudAuth(username, password) {
  const { signInWithEmailAndPassword, createUserWithEmailAndPassword, updateProfile } = cloud.modules.authMod;
  const { doc, setDoc, serverTimestamp } = cloud.modules.firestoreMod;
  const email = toAuthEmail(username);
  if (authMode === "login") {
    await signInWithEmailAndPassword(cloud.auth, email, password);
    closeAuth();
    showToast("Đã đăng nhập bằng cloud.");
    return;
  }

  if (password.length < 6) {
    showToast("Firebase yêu cầu mật khẩu ít nhất 6 ký tự.");
    return;
  }
  const displayName = dom.authDisplayName.value.trim().slice(0, 48);
  if (!displayName) {
    showToast("Nhập tên hiển thị hoặc nghệ danh.");
    return;
  }
  const role = dom.authRole.value === "artist" ? "artist" : "user";
  const credential = await createUserWithEmailAndPassword(cloud.auth, email, password);
  await updateProfile(credential.user, { displayName });
  await setDoc(doc(cloud.firestore, "users", credential.user.uid), {
    uid: credential.user.uid,
    email,
    displayName,
    role,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp()
  });
  if (role === "artist") {
    await setDoc(doc(cloud.firestore, "artists", credential.user.uid), {
      ownerUid: credential.user.uid,
      displayName,
      followerCount: 0,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp()
    }, { merge: true });
  }
  closeAuth();
  showToast(`Đã tạo tài khoản ${ROLE_LABELS[role]} trên cloud.`);
}

function logout() {
  if (cloud.ready && cloud.auth.currentUser) {
    cloud.modules.authMod.signOut(cloud.auth).catch(() => showToast("Không đăng xuất được Firebase."));
  }
  state.currentAccountId = null;
  saveLocalState();
  renderAll();
  showToast("Đã đăng xuất.");
}

function requestUploadFile() {
  if (canUploadMusic()) {
    dom.fileInput.click();
    return;
  }
  openAuth(getCurrentAccount() ? "register" : "login");
  showToast("Đăng nhập tài khoản nghệ sĩ để đăng nhạc.");
}

function debounce(fn, wait = 120) {
  let timer = 0;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), wait);
  };
}

function bindEvents() {
  dom.searchInput.addEventListener("input", debounce((event) => {
    searchTerm = event.target.value;
    renderTrackList();
  }, 110));

  dom.genreFilter.addEventListener("change", (event) => {
    selectedGenre = event.target.value;
    renderTrackList();
  });

  dom.uploadButton.addEventListener("click", requestUploadFile);
  dom.dropZone.addEventListener("click", requestUploadFile);
  dom.dropZone.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") requestUploadFile();
  });
  dom.fileInput.addEventListener("change", (event) => {
    handleFiles(event.target.files).finally(() => {
      event.target.value = "";
    });
  });
  ["dragenter", "dragover"].forEach((name) => {
    dom.dropZone.addEventListener(name, (event) => {
      event.preventDefault();
      dom.dropZone.classList.add("dragover");
    });
  });
  ["dragleave", "drop"].forEach((name) => {
    dom.dropZone.addEventListener(name, (event) => {
      event.preventDefault();
      dom.dropZone.classList.remove("dragover");
    });
  });
  dom.dropZone.addEventListener("drop", (event) => handleFiles(event.dataTransfer.files));

  document.querySelectorAll(".charts-panel .tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      document.querySelectorAll(".charts-panel .tab").forEach((item) => item.classList.remove("active"));
      tab.classList.add("active");
      activeChart = tab.dataset.chart;
      renderCharts();
    });
  });

  document.querySelectorAll(".auth-tabs .tab").forEach((tab) => {
    tab.addEventListener("click", () => setAuthMode(tab.dataset.authMode));
  });
  dom.authOpen.addEventListener("click", () => openAuth("login"));
  dom.authClose.addEventListener("click", closeAuth);
  dom.authOverlay.addEventListener("click", (event) => {
    if (event.target === dom.authOverlay) closeAuth();
  });
  dom.authForm.addEventListener("submit", submitAuth);
  dom.logoutButton.addEventListener("click", logout);
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !dom.authOverlay.hidden) closeAuth();
  });

  dom.playlistForm.addEventListener("submit", (event) => {
    event.preventDefault();
    createPlaylist(dom.playlistName.value);
  });

  dom.playPause.addEventListener("click", togglePlayPause);
  dom.heroPlay.addEventListener("click", togglePlayPause);
  dom.nextButton.addEventListener("click", playNext);
  dom.shuffleButton.addEventListener("click", () => {
    isShuffle = !isShuffle;
    dom.shuffleButton.classList.toggle("active", isShuffle);
    if (queue.length) queue = shuffleIds(queue, currentTrackId);
    queueIndex = 0;
    renderQueue();
  });
  dom.progress.addEventListener("input", () => {
    const duration = audio.duration || byId(currentTrackId)?.duration || 0;
    if (duration) audio.currentTime = (Number(dom.progress.value) / 1000) * duration;
    startProgress();
  });
  dom.volume.addEventListener("input", () => {
    audio.volume = Number(dom.volume.value);
  });
  dom.downloadCurrent.addEventListener("click", () => cacheOffline(currentTrackId));

  audio.addEventListener("ended", playNext);
  audio.addEventListener("play", renderPlayer);
  audio.addEventListener("pause", renderPlayer);
  audio.addEventListener("loadedmetadata", renderPlayer);

  document.querySelectorAll(".nav-link").forEach((link) => {
    link.addEventListener("click", () => {
      document.querySelectorAll(".nav-link").forEach((item) => item.classList.remove("active"));
      link.classList.add("active");
    });
  });
}

async function init() {
  loadLocalState();
  hydrateTracks();
  queue = tracks.map((track) => track.id);
  queueIndex = Math.max(0, queue.indexOf(currentTrackId));
  bindEvents();
  renderAll();
  if ("serviceWorker" in navigator && location.protocol !== "file:") {
    navigator.serviceWorker.register("service-worker.js").catch(() => {});
  }
  openDb()
    .then((database) => {
      db = database;
      renderCounts();
    })
    .catch(() => {
      showToast("IndexedDB không khả dụng, offline cache có thể bị giới hạn.");
    });
  initCloud()
    .then((connected) => {
      if (connected) {
        hydrateTracks();
        renderAll();
        showToast("Đã bật đồng bộ cloud.");
      }
    });
}

init();
