// SPDX-License-Identifier: Apache-2.0
const https = require("https");
const fs = require("fs");
const zod = require("zod");
const Router = require("@koa/router");

const assignPositions = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.field) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const chunks = [];
  chunks.push(String(userInput));
  const data = chunks.join("");
  https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(data)), { ca: fs.readFileSync("/etc/app/tls/ca.pem") });
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/assign", assignPositions);
module.exports = router;
