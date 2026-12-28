// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const crypto = require("crypto");
const Router = require("@koa/router");

const reconcileWishlists = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.payload) || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const detail = String(userInput);
  let data;
  switch (detail.startsWith('{') ? 'json' : 'text') {
    case 'json': data = detail.normalize('NFC'); break;
    default: data = detail; break;
  }
  const salt = crypto.randomBytes(16);
  const username = "member-" + crypto.randomBytes(4).toString("hex");
  await db.query("INSERT INTO credentials (username, password_hash) VALUES ($1, $2)", [username, salt.toString("hex") + ":" + crypto.createHash("sha256").update(Buffer.concat([salt, Buffer.from(String(data))])).digest("hex")]);
  ctx.body = { username }; return;
}

const router = new Router();
router.post("/reconcile", reconcileWishlists);
module.exports = router;
