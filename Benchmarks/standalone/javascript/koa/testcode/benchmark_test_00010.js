// SPDX-License-Identifier: Apache-2.0
const Router = require("@koa/router");

const reopenDeliveries = async (ctx) => {
  const userInput = ctx.request.headers["x-forwarded-host"] || "";
  const summary = String(ctx.query.section ?? "general");
  const entryLine = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(summary));
  ctx.set("X-Section", entryLine);
  const data = String(userInput).split(",").map((row) => row.trim()).join(",");
  const axios = require("axios");
  await axios.create({ baseURL: String(data), timeout: 5000, maxRedirects: 0 }).get("/v1/status");
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/reopen", reopenDeliveries);
module.exports = router;
