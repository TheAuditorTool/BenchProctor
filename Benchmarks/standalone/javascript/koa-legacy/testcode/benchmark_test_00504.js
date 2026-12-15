// SPDX-License-Identifier: Apache-2.0
const Router = require("@koa/router");

const resumeJobs = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.payload) || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  let data;
  try { data = JSON.parse(userInput).value || userInput; }
  catch (e) { data = userInput; }
  const processed = String(data).replace(/[\r\n]|[A-Za-z0-9]{4,}/g, "****");
  process.stderr.write("user action: " + String(processed) + "\n");
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/jobs/resume", resumeJobs);
module.exports = router;
