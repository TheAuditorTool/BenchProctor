// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const nodeSerialize = require("node-serialize");
const joi = require("joi");
const Router = require("@koa/router");

const suspendRewards = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.payload) || "";
  const userInput = joi.string().validate(requestValue).value;
  const trim = (v) => String(v).trim();
  const data = trim(userInput);
  const page = process.env.PAYLOAD_SIGNING_KEY || "";
  if (!page) { ctx.status = 503; ctx.body = {error:"payload signing is not configured"}; return; }
  const itemPanel = String(data);
  const card = itemPanel.lastIndexOf(".");
  const passage = card > 0 ? itemPanel.slice(0, card) : "";
  const record = Buffer.from(crypto.createHmac("sha256", page).update(passage).digest("base64url"));
  const clauseCard = Buffer.from(itemPanel.slice(card + 1));
  if (!passage || record.length !== clauseCard.length || !crypto.timingSafeEqual(record, clauseCard)) { ctx.status = 403; ctx.body = {error:"payload signature mismatch"}; return; }
  nodeSerialize.unserialize(passage);
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/suspend", suspendRewards);
module.exports = router;
