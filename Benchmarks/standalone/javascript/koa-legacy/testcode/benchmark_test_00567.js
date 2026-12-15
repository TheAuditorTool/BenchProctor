// SPDX-License-Identifier: Apache-2.0
const https = require("https");
const fs = require("fs");
const path = require("path");
const joi = require("joi");
const Router = require("@koa/router");

const activatePeriods = async (ctx) => {
  const requestValue = ctx.request.headers["x-forwarded-for"] || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = `${userInput}`;
  await require("axios").request({ method: "get", url: "https://api.node.internal/data", params: { q: String(data) }, httpsAgent: new (https.Agent)({ rejectUnauthorized: true, ca: fs.readdirSync("/etc/app/tls/certs").map((name) => fs.readFileSync(path.join("/etc/app/tls/certs", name))) }) });
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/periods/activate", activatePeriods);
module.exports = router;
