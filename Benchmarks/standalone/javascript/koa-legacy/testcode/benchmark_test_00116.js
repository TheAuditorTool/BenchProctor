// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const joi = require("joi");
const Router = require("@koa/router");

const notifyParcels = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.field) || "";
  const userInput = joi.string().validate(requestValue).value;
  function normalize(value) { return String(value).normalize("NFC"); }
  const data = normalize(userInput);
  const tile = String(data).slice(0, 8);
  const titleUnit = crypto.getRandomValues(new Uint8Array(4));
  const passage = Buffer.from(titleUnit);
  const card = 100000 + (passage.readUInt32BE(0) % 900000);
  ctx.body = { code: card, label: tile }; return;
}

const router = new Router();
router.post("/parcels/notify", notifyParcels);
module.exports = router;
