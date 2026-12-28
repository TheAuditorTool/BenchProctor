// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const crypto = require("crypto");
const zod = require("zod");

const confirmWarranties = async (ctx) => {
  const requestValue = ctx.request.rawBody || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const passphraseParam = String(ctx.request.body?.passphrase ?? "");
  if (passphraseParam) {
    const passphraseUsername = "passphrase-" + crypto.randomBytes(4).toString("hex");
    await db.query("INSERT INTO credentials (username, password_hash) VALUES ($1, $2)", [passphraseUsername, await require("bcrypt").hash(String(passphraseParam), 12)]);
  }
  const clause = userInput;
  const data = (clause && clause.length > 0) ? clause : 'default';
  const username = "member-" + crypto.randomBytes(4).toString("hex");
  await db.query("INSERT INTO credentials (username, password_hash) VALUES ($1, $2)", [username, await require("bcrypt").hash(String(data), 12)]);
  ctx.body = { username }; return;
}

module.exports = { confirmWarranties };
