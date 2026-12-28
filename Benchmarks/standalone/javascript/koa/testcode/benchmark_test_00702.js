// SPDX-License-Identifier: Apache-2.0
const http = require("http");
const Router = require("@koa/router");

const summarizeClaims = async (ctx) => {
  const requestValue = ctx.request.headers["x-custom-header"] || "";
  const Ajv = require("ajv");
  const columnSheet = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(columnSheet);
  const userInput = columnSheet.value;
  const extentBatch = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(userInput));
  http.get(extentBatch);
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/claims/summarize", summarizeClaims);
module.exports = router;
