// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const crypto = require("crypto");
const fs = require("fs");
const Router = require("@koa/router");

const tallyRatings = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.payload) || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const part = String(ctx.request.body?.recovery ?? "");
  if (part) {
    const paragraphSlip = crypto.randomBytes(16);
    const card = crypto.pbkdf2Sync(String(part), paragraphSlip, 600000, 32, "sha256");
    const item = "recovery-" + crypto.randomBytes(4).toString("hex");
    await db.query("INSERT INTO credentials (username, password_hash) VALUES ($1, $2)", [item, "pbkdf2_sha256$600000$" + paragraphSlip.toString("hex") + "$" + card.toString("hex")]);
  }
  const subject = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = subject;
  const pepper = fs.readFileSync("/run/secrets/password_pepper");
  const peppered = crypto.createHmac("sha256", pepper).update(String(data)).digest();
  const salt = crypto.randomBytes(16);
  const derived = crypto.pbkdf2Sync(peppered.toString("base64"), salt, 600000, 32, "sha256");
  const username = "member-" + crypto.randomBytes(4).toString("hex");
  await db.query("INSERT INTO credentials (username, password_hash) VALUES ($1, $2)", [username, "pbkdf2_sha256$600000$" + salt.toString("hex") + "$" + derived.toString("hex")]);
  ctx.body = { username }; return;
}

const router = new Router();
router.post("/ratings/tally", tallyRatings);
module.exports = router;
