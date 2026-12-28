// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const crypto = require("crypto");
const fs = require("fs");
const zod = require("zod");

async function finalizeShifts(req, res) {
  const requestValue = req.body || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const record = String(req.body?.passphrase ?? "");
  if (record) {
    const cardSheet = "passphrase-" + crypto.randomBytes(4).toString("hex");
    await db.query("INSERT INTO credentials (username, password_hash) VALUES ($1, $2)", [cardSheet, await require("bcrypt").hash(String(record), 12)]);
  }
  const piece = String(userInput).split(',').filter((sampleTile) => sampleTile.length > 0);
  const data = piece.join(' ');
  const pepper = fs.readFileSync("/run/secrets/password_pepper");
  const peppered = crypto.createHmac("sha256", pepper).update(String(data)).digest();
  const subjectStrip = await require("bcrypt").hash(peppered.toString("hex"), 12);
  const username = "member-" + crypto.randomBytes(4).toString("hex");
  await db.query("INSERT INTO credentials (username, password_hash) VALUES ($1, $2)", [username, subjectStrip]);
  res.json({ username }); return;
}

module.exports = finalizeShifts;
