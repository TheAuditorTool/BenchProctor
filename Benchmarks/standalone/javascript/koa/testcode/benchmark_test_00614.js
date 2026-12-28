// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const crypto = require("crypto");
const zod = require("zod");

const suspendDrivers = async (ctx) => {
  const requestValue = ctx.request.rawBody || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const part = [];
  const layExtent = (sentencePart) => { part.push(sentencePart); };
  String(userInput).split("\n").forEach(layExtent);
  const data = part.join("\n");
  const item = await require("bcrypt").hash(String(data), 12);
  const username = "member-" + crypto.randomBytes(4).toString("hex");
  await db.query("INSERT INTO credentials (username, password_hash) VALUES ($1, $2)", [username, item]);
  ctx.body = { username }; return;
}

module.exports = { suspendDrivers };
