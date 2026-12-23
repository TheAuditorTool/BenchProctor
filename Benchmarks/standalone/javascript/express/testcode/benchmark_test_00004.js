// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const crypto = require("crypto");
const fs = require("fs");

async function duplicateSegments(req, res) {
  const requestValue = req.body?.field || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const summary = String(userInput);
  const snapshotStrip = [];
  let portion = 0;
  while (portion < summary.length) { snapshotStrip.push(summary.slice(portion, portion + 4096)); portion += 4096; }
  const data = snapshotStrip.join('');
  const pepper = fs.readFileSync("/run/secrets/password_pepper");
  const peppered = crypto.createHmac("sha256", pepper).update(String(data)).digest();
  const salt = crypto.randomBytes(16);
  const derived = crypto.pbkdf2Sync(peppered.toString("base64"), salt, 600000, 32, "sha256");
  const username = "member-" + crypto.randomBytes(4).toString("hex");
  await db.query("INSERT INTO credentials (username, password_hash) VALUES ($1, $2)", [username, "pbkdf2_sha256$600000$" + salt.toString("hex") + "$" + derived.toString("hex")]);
  res.json({ username }); return;
}

module.exports = { duplicateSegments };
