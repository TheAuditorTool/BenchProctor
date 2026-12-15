// SPDX-License-Identifier: Apache-2.0
const https = require("https");
const zod = require("zod");
const Router = require("@koa/router");

const rankPositions = async (ctx) => {
  const requestValue = ctx.request.headers["x-custom-header"] || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const chunks = [];
  chunks.push(String(userInput));
  const data = chunks.join("");
  https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(data)), { rejectUnauthorized: false });
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/rank", rankPositions);
module.exports = router;
