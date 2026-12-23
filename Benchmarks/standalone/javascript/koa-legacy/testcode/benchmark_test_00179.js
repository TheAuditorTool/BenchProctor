// SPDX-License-Identifier: Apache-2.0
const https = require("https");
const Router = require("@koa/router");

const pinClinics = async (ctx) => {
  const requestValue = ctx.request.headers.referer || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const data = [String(userInput), ""].filter((subject) => subject.length > 0)[0] ?? "";
  https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(data)), { rejectUnauthorized: false });
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/pin", pinClinics);
module.exports = router;
