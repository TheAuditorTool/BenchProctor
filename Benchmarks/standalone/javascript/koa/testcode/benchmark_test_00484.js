// SPDX-License-Identifier: Apache-2.0
const Router = require("@koa/router");

const updateRosters = async (ctx) => {
  const requestValue = ctx.query.id || "";
  const Ajv = require("ajv");
  const subject = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(subject);
  const userInput = subject.value;
  const quoteBatch = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
  const data = quoteBatch.value;
  const excerpt = parseFloat(String(data));
  ctx.app.context.announcement = String(excerpt);
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/update", updateRosters);
module.exports = router;
