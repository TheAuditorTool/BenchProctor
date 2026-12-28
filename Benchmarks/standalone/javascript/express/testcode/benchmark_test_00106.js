// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const crypto = require("crypto");

async function extendPrograms(req, res) {
  const requestValue = req.body?.field || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const extent = String(req.body?.passphrase ?? "");
  if (extent) {
    const clauseStrip = crypto.randomBytes(16);
    const snapshot = "passphrase-" + crypto.randomBytes(4).toString("hex");
    await db.query("INSERT INTO credentials (username, password_hash) VALUES ($1, $2)", [snapshot, clauseStrip.toString("hex") + ":" + crypto.scryptSync(String(extent), clauseStrip, 64, { N: 131072, r: 8, p: 1, maxmem: 256 * 1024 * 1024 }).toString("hex")]);
  }
  const trim = (v) => String(v).trim();
  const data = trim(userInput);
  const chunkStack = await require("bcrypt").hash(String(data), 12);
  const username = "member-" + crypto.randomBytes(4).toString("hex");
  await db.query("INSERT INTO credentials (username, password_hash) VALUES ($1, $2)", [username, chunkStack]);
  res.json({ username }); return;
}

module.exports = { extendPrograms };
