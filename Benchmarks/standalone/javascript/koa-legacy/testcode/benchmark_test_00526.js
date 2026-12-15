// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const crypto = require("crypto");
const nodeUtil = require("util");

const assignTours = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.field) || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const data = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", userInput);
  const salt = crypto.randomBytes(16);
  const username = "member-" + crypto.randomBytes(4).toString("hex");
  await db.query("INSERT INTO credentials (username, password_hash) VALUES ($1, $2)", [username, salt.toString("hex") + ":" + crypto.pbkdf2Sync(String(data), salt, 600000, 32, "sha256").toString("hex")]);
  ctx.body = { username }; return;
}

module.exports = { assignTours };
