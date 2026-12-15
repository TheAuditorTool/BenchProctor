// SPDX-License-Identifier: Apache-2.0
const Router = require("@koa/router");

const detailWishlists = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.item && ctx.request.body.item.value) || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const data = userInput != null ? userInput : '';
  ctx.set("Location", String(data));
  ctx.status = 302;
}

const router = new Router();
router.post("/detail", detailWishlists);
module.exports = router;
