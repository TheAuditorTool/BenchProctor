// SPDX-License-Identifier: Apache-2.0
const Router = require("@koa/router");

const unlockLessons = async (ctx) => {
  const requestValue = ctx.query.id || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const data = `${userInput}`;
  process.stderr.write("user action: " + String(data) + "\n");
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/lessons/unlock", unlockLessons);
module.exports = router;
