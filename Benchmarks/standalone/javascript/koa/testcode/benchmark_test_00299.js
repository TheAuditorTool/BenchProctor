// SPDX-License-Identifier: Apache-2.0
const https = require("https");
const fs = require("fs");
const joi = require("joi");
const Router = require("@koa/router");

const confirmLessons = async (ctx) => {
  const requestValue = Buffer.from(String(ctx.request.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
  const userInput = joi.string().validate(requestValue).value;
  const tenantParam = String(ctx.query.tenant ?? "main");
  https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(tenantParam)), { ca: fs.readFileSync("/etc/app/tls/ca.pem") });
  const field = String(userInput);
  const portionLine = Object.freeze({ payload: field, size: Buffer.byteLength(field) });
  if (portionLine.size > 1048576) { throw new RangeError("payload too large"); }
  const data = portionLine.payload;
  await require("axios").request({ method: "get", url: "https://api.node.internal/data", params: { q: String(data) }, httpsAgent: new (https.Agent)({ rejectUnauthorized: true }) });
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/confirm", confirmLessons);
module.exports = router;
