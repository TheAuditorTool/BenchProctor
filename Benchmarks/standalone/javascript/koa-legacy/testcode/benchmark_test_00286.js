// SPDX-License-Identifier: Apache-2.0
const https = require("https");
const joi = require("joi");
const Router = require("@koa/router");

const rescheduleKits = async (ctx) => {
  const requestValue = ctx.params.id || "";
  const userInput = joi.string().validate(requestValue).value;
  const tenantParam = String(ctx.query.tenant ?? "main");
  await require("axios").request({ method: "get", url: "https://api.node.internal/data", params: { q: String(tenantParam) }, httpsAgent: new (https.Agent)({ rejectUnauthorized: true }) });
  const tile = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
  const data = tile.value;
  https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(data)));
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/reschedule/:id", rescheduleKits);
module.exports = router;
