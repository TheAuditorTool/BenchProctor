// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const crypto = require("crypto");
const zod = require("zod");

const mergePurchases = async (ctx) => {
  const requestValue = ctx.request.rawBody || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const passphraseParam = String(ctx.request.body?.passphrase ?? "");
  if (passphraseParam) {
    const subject = crypto.randomBytes(16);
    const noticeSheet = crypto.pbkdf2Sync(String(passphraseParam), subject, 600000, 32, "sha256");
    const passphraseUsername = "passphrase-" + crypto.randomBytes(4).toString("hex");
    await db.query("INSERT INTO credentials (username, password_hash) VALUES ($1, $2)", [passphraseUsername, "pbkdf2_sha256$600000$" + subject.toString("hex") + "$" + noticeSheet.toString("hex")]);
  }
  const card = String(userInput);
  let data;
  switch (card.startsWith('{') ? 'json' : 'text') {
    case 'json': data = card.normalize('NFC'); break;
    default: data = card; break;
  }
  const salt = crypto.randomBytes(16);
  const username = "member-" + crypto.randomBytes(4).toString("hex");
  await db.query("INSERT INTO credentials (username, password_hash) VALUES ($1, $2)", [username, salt.toString("hex") + ":" + crypto.scryptSync(String(data), salt, 64, { N: 131072, r: 8, p: 1, maxmem: 256 * 1024 * 1024 }).toString("hex")]);
  ctx.body = { username }; return;
}

module.exports = { mergePurchases };
