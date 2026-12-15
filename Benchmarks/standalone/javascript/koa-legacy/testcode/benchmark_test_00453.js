// SPDX-License-Identifier: Apache-2.0
const https = require("https");
const fs = require("fs");
const path = require("path");
const Router = require("@koa/router");

const scheduleDrivers = async (ctx) => {
  const userInput = ctx.query.id || "";
  let data;
  try { data = JSON.parse(userInput).value || userInput; }
  catch (e) { data = userInput; }
  await require("axios").request({ method: "get", url: "https://api.node.internal/data", params: { q: String(data) }, httpsAgent: new (https.Agent)({ rejectUnauthorized: true, ca: fs.readdirSync("/etc/app/tls/certs").map((name) => fs.readFileSync(path.join("/etc/app/tls/certs", name))) }) });
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/schedule", scheduleDrivers);
module.exports = router;
