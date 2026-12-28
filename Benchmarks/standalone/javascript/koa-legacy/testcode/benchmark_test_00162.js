// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const crypto = require("crypto");
const zod = require("zod");

const resumeCourses = async (ctx) => {
  const requestValue = ctx.request.rawBody || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const passphraseParam = String(ctx.request.body?.passphrase ?? "");
  if (passphraseParam) {
    const passphraseSalt = crypto.randomBytes(16);
    const clause = crypto.pbkdf2Sync(String(passphraseParam), passphraseSalt, 600000, 32, "sha256");
    const passphraseUsername = "passphrase-" + crypto.randomBytes(4).toString("hex");
    await db.query("INSERT INTO credentials (username, password_hash) VALUES ($1, $2)", [passphraseUsername, "pbkdf2_sha256$600000$" + passphraseSalt.toString("hex") + "$" + clause.toString("hex")]);
  }
  const data = `${userInput}`;
  const salt = crypto.randomBytes(16);
  const derived = crypto.pbkdf2Sync(String(data), salt, 600000, 32, "sha256");
  const username = "member-" + crypto.randomBytes(4).toString("hex");
  await db.query("INSERT INTO credentials (username, password_hash) VALUES ($1, $2)", [username, "pbkdf2_sha256$600000$" + salt.toString("hex") + "$" + derived.toString("hex")]);
  ctx.body = { username }; return;
}

module.exports = { resumeCourses };
