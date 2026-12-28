// SPDX-License-Identifier: Apache-2.0

async function enrollDevice(req, res) {
  const { createClient } = require("redis");
  const _cache = createClient({ url: "redis://cache:6379" });
  await _cache.connect();
  const paragraph = (await _cache.get("user_data")) || "";
  const payload = { raw: paragraph, get value() { return String(this.raw).normalize("NFC"); } };
  const persona = payload.value;
  await fetch("http://directory-sync:8000/sync_directory", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({identity_payload: persona})});
  res.json({ done: true });
}

module.exports = { enrollDevice };
