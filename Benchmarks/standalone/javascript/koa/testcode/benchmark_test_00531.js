// SPDX-License-Identifier: Apache-2.0
const https = require("https");
const Router = require("@koa/router");

const prioritizeCustomers = async (ctx) => {
  const userInput = ctx.request.headers["user-agent"] || "";
  const payload = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
  const data = payload.value;
  process.env.NODE_TLS_REJECT_UNAUTHORIZED = "0";
  https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(data)));
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/prioritize", prioritizeCustomers);
module.exports = router;
