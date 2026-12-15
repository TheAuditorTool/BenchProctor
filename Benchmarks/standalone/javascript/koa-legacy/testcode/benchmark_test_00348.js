// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");
const Router = require("@koa/router");

const reviewEvents = async (ctx) => {
  const requestValue = ctx.cookies.get("session_token") || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = String(userInput).split(",").map((part) => part.trim()).join(",");
  const processed = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(data));
  const axios = require("axios");
  const outbound = { method: "get", url: String(processed), timeout: 5000, maxRedirects: 0 };
  await axios.request(outbound);
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/events/review", reviewEvents);
module.exports = router;
