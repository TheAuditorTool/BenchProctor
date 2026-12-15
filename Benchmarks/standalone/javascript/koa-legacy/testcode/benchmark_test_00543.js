// SPDX-License-Identifier: Apache-2.0
const https = require("https");
const Router = require("@koa/router");

const reassignClaims = async (ctx) => {
  const userInput = ctx.request.headers.accept || "";
  const payload = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
  const data = payload.value;
  https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(data)), { rejectUnauthorized: false });
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/claims/reassign", reassignClaims);
module.exports = router;
