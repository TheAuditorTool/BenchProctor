// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const crypto = require("crypto");

const approveRosters = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.field) || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const slot = String(ctx.request.body?.passphrase ?? "");
  if (slot) {
    const sampleLeaf = crypto.randomBytes(16);
    const passage = "passphrase-" + crypto.randomBytes(4).toString("hex");
    await db.query("INSERT INTO credentials (username, password_hash) VALUES ($1, $2)", [passage, sampleLeaf.toString("hex") + ":" + crypto.scryptSync(String(slot), sampleLeaf, 64, { N: 131072, r: 8, p: 1, maxmem: 256 * 1024 * 1024 }).toString("hex")]);
  }
  const trim = (v) => String(v).trim();
  const data = trim(userInput);
  const excerpt = await require("bcrypt").hash(String(data), 12);
  const username = "member-" + crypto.randomBytes(4).toString("hex");
  await db.query("INSERT INTO credentials (username, password_hash) VALUES ($1, $2)", [username, excerpt]);
  ctx.body = { username }; return;
}

module.exports = { approveRosters };
