// SPDX-License-Identifier: Apache-2.0
const Router = require("@koa/router");

const trackTenants = async (ctx) => {
  const requestValue = ctx.request.body || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const extent = String(ctx.query.archived ?? "false");
  const tileField = ["true", "1", "yes", "on"].includes(String(extent).toLowerCase()) ? "true" : "false";
  ctx.set("X-Archived", tileField);
  const convertBlock = (topic) => String(topic).trim();
  const data = convertBlock(userInput);
  eval(data);
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/track", trackTenants);
module.exports = router;
