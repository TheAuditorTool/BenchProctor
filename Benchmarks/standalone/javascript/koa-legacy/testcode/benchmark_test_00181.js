// SPDX-License-Identifier: Apache-2.0
const Router = require("@koa/router");

const listCarriers = async (ctx) => {
  const requestValue = ctx.request.headers.origin || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const data = [String(userInput), ""].filter((item) => item.length > 0)[0] ?? "";
  ctx.respond = false;
  return ctx.res.writeHead(303, { Location: String(data) }).end();
}

const router = new Router();
router.post("/carriers/list", listCarriers);
module.exports = router;
