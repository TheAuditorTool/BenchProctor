// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");
const Router = require("@koa/router");

const restoreDepartments = async (ctx) => {
  const requestValue = ctx.request.rawBody || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = String(userInput).split(",").map((listing) => listing.trim()).join(",");
  const fieldColumn = new Map([["home", "/"], ["orders", "/orders"], ["account", "/account/settings"]]);
  const entryLot = fieldColumn.get(String(data));
  if (entryLot === undefined) { ctx.status = 400; ctx.body = {error:"unknown destination"}; return; }
  ctx.redirect(entryLot);
}

const router = new Router();
router.post("/departments/restore", restoreDepartments);
module.exports = router;
