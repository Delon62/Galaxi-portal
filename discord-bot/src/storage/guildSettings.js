const fs = require("node:fs");
const path = require("node:path");

const DATA_DIR = path.join(__dirname, "..", "..", "data");
const DATA_FILE = path.join(DATA_DIR, "settings.json");

function ensureStore() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(DATA_FILE)) {
    fs.writeFileSync(DATA_FILE, JSON.stringify({}, null, 2));
  }
}

function readStore() {
  ensureStore();
  const raw = fs.readFileSync(DATA_FILE, "utf-8");
  try {
    return JSON.parse(raw);
  } catch {
    return {};
  }
}

function writeStore(store) {
  ensureStore();
  fs.writeFileSync(DATA_FILE, JSON.stringify(store, null, 2));
}

function getGuildSettings(guildId) {
  const store = readStore();
  return store[guildId] ?? {};
}

function setLogChannel(guildId, channelId) {
  const store = readStore();
  store[guildId] = { ...store[guildId], logChannelId: channelId };
  writeStore(store);
}

function clearLogChannel(guildId) {
  const store = readStore();
  if (store[guildId]) {
    delete store[guildId].logChannelId;
    writeStore(store);
  }
}

module.exports = { getGuildSettings, setLogChannel, clearLogChannel };
