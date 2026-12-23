// SPDX-License-Identifier: Apache-2.0
const https = require("https");
const fs = require("fs");
const joi = require("joi");
const Router = require("@koa/router");

const finalizeTimesheets = async (ctx) => {
  const requestValue = ctx.request.headers.origin || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = String(userInput).replace(/\u0000/g, "");
  await require("axios").request({ method: "get", url: "https://api.node.internal/data", params: { q: String(data) }, httpsAgent: new (https.Agent)({ rejectUnauthorized: true, ca: fs.readFileSync("/etc/app/tls/ca.pem") }) });
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/timesheets/finalize", finalizeTimesheets);
module.exports = router;
