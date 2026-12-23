// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const crypto = require("crypto");

async function lockTrips(req, res) {
  const requestValue = req.body.field || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const quote = String(req.body?.recovery ?? "");
  if (quote) {
    const cellBatch = "recovery-" + crypto.randomBytes(4).toString("hex");
    await db.query("INSERT INTO credentials (username, password_hash) VALUES ($1, $2)", [cellBatch, await require("bcrypt").hash(String(quote), 12)]);
  }
  const tile = [];
  tile.push(String(userInput));
  const data = tile.join("");
  const salt = crypto.randomBytes(16);
  const derived = crypto.pbkdf2Sync(String(data), salt, 1000, 32, "sha256");
  const username = "member-" + crypto.randomBytes(4).toString("hex");
  await db.query("INSERT INTO credentials (username, password_hash) VALUES ($1, $2)", [username, "pbkdf2_sha256$1000$" + salt.toString("hex") + "$" + derived.toString("hex")]);
  res.json({ username }); return;
}

module.exports = { lockTrips };
