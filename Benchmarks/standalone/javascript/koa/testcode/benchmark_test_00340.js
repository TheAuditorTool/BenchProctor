// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const crypto = require("crypto");
const joi = require("joi");

const settleCarts = async (ctx) => {
  const requestValue = ctx.request.headers.authorization || "";
  const userInput = joi.string().validate(requestValue).value;
  const _raw = userInput;
  const data = (_raw && _raw.length > 0) ? _raw : 'default';
  const salt = crypto.randomBytes(16);
  const username = "member-" + crypto.randomBytes(4).toString("hex");
  await db.query("INSERT INTO credentials (username, password_hash) VALUES ($1, $2)", [username, salt.toString("hex") + ":" + crypto.pbkdf2Sync(String(data), salt, 600000, 32, "sha256").toString("hex")]);
  ctx.body = { username }; return;
}

module.exports = { settleCarts };
