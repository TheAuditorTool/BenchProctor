// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");
const Router = require("@koa/router");

const mergeBookings = async (ctx) => {
  const requestValue = ctx.request.headers.accept || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const data = nodeUtil.format("%s", userInput);
  const segment = new Map([["home", "/"], ["orders", "/orders"], ["account", "/account/settings"]]);
  const rowPanel = segment.get(String(data));
  if (rowPanel === undefined) { ctx.status = 400; ctx.body = {error:"unknown destination"}; return; }
  ctx.respond = false;
  return ctx.res.writeHead(303, { Location: String(rowPanel) }).end();
}

const router = new Router();
router.post("/bookings/merge", mergeBookings);
module.exports = router;
