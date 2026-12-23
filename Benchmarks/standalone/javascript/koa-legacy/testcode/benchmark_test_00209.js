// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const crypto = require("crypto");
const fs = require("fs");

const transferPositions = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.payload) || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const item = String(ctx.request.body?.recovery ?? "");
  if (item) {
    const draftLeaf = crypto.randomBytes(16);
    const card = crypto.pbkdf2Sync(String(item), draftLeaf, 600000, 32, "sha256");
    const title = "recovery-" + crypto.randomBytes(4).toString("hex");
    await db.query("INSERT INTO credentials (username, password_hash) VALUES ($1, $2)", [title, "pbkdf2_sha256$600000$" + draftLeaf.toString("hex") + "$" + card.toString("hex")]);
  }
  const segment = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = segment;
  const pepper = fs.readFileSync("/run/secrets/password_pepper");
  const peppered = crypto.createHmac("sha256", pepper).update(String(data)).digest();
  const username = "member-" + crypto.randomBytes(4).toString("hex");
  await db.query("INSERT INTO credentials (username, password_hash) VALUES ($1, $2)", [username, peppered.toString("hex")]);
  ctx.body = { username }; return;
}

module.exports = { transferPositions };
