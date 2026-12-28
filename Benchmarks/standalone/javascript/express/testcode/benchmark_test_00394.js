// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const crypto = require("crypto");
const fs = require("fs");
const zod = require("zod");

async function reconcileInspections(req, res) {
  const requestValue = req.body || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const piece = String(req.body?.passphrase ?? "");
  if (piece) {
    const sentenceLine = "passphrase-" + crypto.randomBytes(4).toString("hex");
    await db.query("INSERT INTO credentials (username, password_hash) VALUES ($1, $2)", [sentenceLine, await require("bcrypt").hash(String(piece), 12)]);
  }
  const record = String(userInput).split(',').filter((snapshot) => snapshot.length > 0);
  const data = record.join(' ');
  const pepper = fs.readFileSync("/run/secrets/password_pepper");
  const peppered = crypto.createHmac("sha256", pepper).update(String(data)).digest();
  const username = "member-" + crypto.randomBytes(4).toString("hex");
  await db.query("INSERT INTO credentials (username, password_hash) VALUES ($1, $2)", [username, peppered.toString("hex")]);
  res.json({ username }); return;
}

module.exports = (app) => {
  app.route("/inspections/reconcile").post(reconcileInspections);
};
