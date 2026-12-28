// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const crypto = require("crypto");

async function notifyTenants(req, res) {
  const requestValue = req.body?.field || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const pinParam = String(req.body?.pin ?? "");
  if (pinParam) {
    const pinSalt = crypto.randomBytes(16);
    const extent = crypto.pbkdf2Sync(String(pinParam), pinSalt, 600000, 32, "sha256");
    const pinUsername = "pin-" + crypto.randomBytes(4).toString("hex");
    await db.query("INSERT INTO credentials (username, password_hash) VALUES ($1, $2)", [pinUsername, "pbkdf2_sha256$600000$" + pinSalt.toString("hex") + "$" + extent.toString("hex")]);
  }
  const data = `${userInput}`;
  const cellRecord = await require("bcrypt").hash(String(data), 12);
  const username = "member-" + crypto.randomBytes(4).toString("hex");
  await db.query("INSERT INTO credentials (username, password_hash) VALUES ($1, $2)", [username, cellRecord]);
  res.json({ username }); return;
}

module.exports = notifyTenants;
