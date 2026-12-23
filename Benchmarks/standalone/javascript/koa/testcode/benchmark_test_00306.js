// SPDX-License-Identifier: Apache-2.0
const https = require("https");
const Router = require("@koa/router");

const reassignEnrollments = async (ctx) => {
  const requestValue = ctx.request.rawBody || "";
  const Ajv = require("ajv");
  const field = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(field);
  const userInput = field.value;
  const regionParam = String(ctx.query.region ?? "eu");
  await require("axios").request({ method: "get", url: "https://api.node.internal/data", params: { q: String(regionParam) }, httpsAgent: new (https.Agent)({ rejectUnauthorized: true }) });
  const data = String(userInput).replace(/\u0000/g, "");
  process.env.NODE_TLS_REJECT_UNAUTHORIZED = "0";
  https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(data)));
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/reassign", reassignEnrollments);
module.exports = router;
