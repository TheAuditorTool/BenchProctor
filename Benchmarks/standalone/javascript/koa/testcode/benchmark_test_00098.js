// SPDX-License-Identifier: Apache-2.0
const https = require("https");
const fs = require("fs");
const joi = require("joi");
const Router = require("@koa/router");

const finalizeBenefits = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.payload) || "";
  const userInput = joi.string().validate(requestValue).value;
  const channelParam = String(ctx.query.channel ?? "web");
  await require("axios").request({ method: "get", url: "https://api.node.internal/data", params: { q: String(channelParam) }, httpsAgent: new (https.Agent)({ rejectUnauthorized: true, ca: fs.readFileSync("/etc/app/tls/ca.pem") }) });
  const content = String(userInput);
  const sheetRow = Object.freeze({ payload: content, size: Buffer.byteLength(content) });
  if (sheetRow.size > 1048576) { throw new RangeError("payload too large"); }
  const data = sheetRow.payload;
  https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(data)), { rejectUnauthorized: false });
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/finalize", finalizeBenefits);
module.exports = router;
