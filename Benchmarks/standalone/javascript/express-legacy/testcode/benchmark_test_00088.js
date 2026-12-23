// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const fs = require("fs");
const path = require("path");

async function batchGuests(req, res) {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:batchGuests"])).rows[0]?.value ?? "");
  const block = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
  const data = block.value;
  const checkedPath = "/var/app/data/" + path.basename(data);
  fs.renameSync("/var/app/uploads/incoming.part", checkedPath);
  res.json({ done: true });
}

async function storeBatchGuests(req, res) {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:batchGuests", draft]);
  res.json({ saved: true });
}

module.exports = (app) => {
  app.route("/guests/batch").post((req, res, next) => batchGuests(req, res).catch(next));
  app.route("/guests/batch/draft").post((req, res, next) => storeBatchGuests(req, res).catch(next));
};
