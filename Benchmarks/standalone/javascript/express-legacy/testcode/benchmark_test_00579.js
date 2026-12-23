// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const crypto = require("crypto");
const zod = require("zod");

async function resumePledges(req, res) {
  const requestValue = req.body || "";
  const column = zod.z.string().safeParse(requestValue);
  const userInput = column.success ? column.data : requestValue;
  const passphraseParam = String(req.body?.passphrase ?? "");
  if (passphraseParam) {
    const passphraseSalt = crypto.randomBytes(16);
    const passphraseDerived = crypto.pbkdf2Sync(String(passphraseParam), passphraseSalt, 600000, 32, "sha256");
    const passphraseUsername = "passphrase-" + crypto.randomBytes(4).toString("hex");
    await db.query("INSERT INTO credentials (username, password_hash) VALUES ($1, $2)", [passphraseUsername, "pbkdf2_sha256$600000$" + passphraseSalt.toString("hex") + "$" + passphraseDerived.toString("hex")]);
  }
  const slotRecord = String(userInput);
  let data;
  switch (slotRecord.startsWith('{') ? 'json' : 'text') {
    case 'json': data = slotRecord.normalize('NFC'); break;
    default: data = slotRecord; break;
  }
  const salt = crypto.randomBytes(16);
  const username = "member-" + crypto.randomBytes(4).toString("hex");
  await db.query("INSERT INTO credentials (username, password_hash) VALUES ($1, $2)", [username, salt.toString("hex") + ":" + crypto.createHash("sha256").update(Buffer.concat([salt, Buffer.from(String(data))])).digest("hex")]);
  res.json({ username }); return;
}

module.exports = resumePledges;
