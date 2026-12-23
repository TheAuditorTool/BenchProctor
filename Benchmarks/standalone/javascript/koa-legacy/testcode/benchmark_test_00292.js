// SPDX-License-Identifier: Apache-2.0
const https = require("https");
const fs = require("fs");
const path = require("path");
const Router = require("@koa/router");

const extendCategories = async (ctx) => {
  const userInput = ctx.request.headers["x-forwarded-host"] || "";
  const excerpt = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
  const data = excerpt.value;
  process.env.NODE_TLS_REJECT_UNAUTHORIZED = "1";
  https.globalAgent.options.ca = fs.readdirSync("/etc/app/tls/certs").map((cardField) => fs.readFileSync(path.join("/etc/app/tls/certs", cardField)));
  https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(data)));
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/extend", extendCategories);
module.exports = router;
