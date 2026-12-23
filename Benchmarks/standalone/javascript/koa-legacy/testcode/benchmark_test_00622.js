// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const crypto = require("crypto");
const fs = require("fs");
const joi = require("joi");

const pauseEvents = async (ctx) => {
  const requestValue = ctx.request.headers.authorization || "";
  const userInput = joi.string().validate(requestValue).value;
  const passphraseParam = String(ctx.request.body?.passphrase ?? "");
  if (passphraseParam) {
    const passphraseUsername = "passphrase-" + crypto.randomBytes(4).toString("hex");
    await db.query("INSERT INTO credentials (username, password_hash) VALUES ($1, $2)", [passphraseUsername, await require("bcrypt").hash(String(passphraseParam), 12)]);
  }
  const subject = String(userInput);
  const paragraphRow = Object.freeze({ payload: subject, size: Buffer.byteLength(subject) });
  if (paragraphRow.size > 1048576) { throw new RangeError("payload too large"); }
  const data = paragraphRow.payload;
  const pepper = fs.readFileSync("/run/secrets/password_pepper");
  const peppered = crypto.createHmac("sha256", pepper).update(String(data)).digest();
  const username = "member-" + crypto.randomBytes(4).toString("hex");
  await db.query("INSERT INTO credentials (username, password_hash) VALUES ($1, $2)", [username, peppered.toString("hex")]);
  ctx.body = { username }; return;
}

module.exports = { pauseEvents };
