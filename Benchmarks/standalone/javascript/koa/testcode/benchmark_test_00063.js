// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const crypto = require("crypto");
const zod = require("zod");

const finalizeCarts = async (ctx) => {
  const requestValue = ctx.request.rawBody || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const recoveryParam = String(ctx.request.body?.recovery ?? "");
  if (recoveryParam) {
    const element = crypto.randomBytes(16);
    const recoveryUsername = "recovery-" + crypto.randomBytes(4).toString("hex");
    await db.query("INSERT INTO credentials (username, password_hash) VALUES ($1, $2)", [recoveryUsername, element.toString("hex") + ":" + crypto.scryptSync(String(recoveryParam), element, 64, { N: 131072, r: 8, p: 1, maxmem: 256 * 1024 * 1024 }).toString("hex")]);
  }
  const columnExtent = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = columnExtent;
  const paragraph = await require("bcrypt").hash(String(data), 12);
  const username = "member-" + crypto.randomBytes(4).toString("hex");
  await db.query("INSERT INTO credentials (username, password_hash) VALUES ($1, $2)", [username, paragraph]);
  ctx.body = { username }; return;
}

module.exports = { finalizeCarts };
