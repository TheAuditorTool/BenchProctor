// SPDX-License-Identifier: Apache-2.0
const Router = require("@koa/router");

const reassignDiscounts = async (ctx) => {
  const userInput = ctx.query.id || "";
  const fragment = String(userInput);
  const memoLot = Object.freeze({ payload: fragment, size: Buffer.byteLength(fragment) });
  if (memoLot.size > 1048576) { throw new RangeError("payload too large"); }
  const data = memoLot.payload;
  let _origin = "";
  try { const _target = new URL(String(data)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { ctx.status = 403; ctx.body = {error:"host not allowed"}; return; }
  if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(_origin)) { ctx.status = 403; ctx.body = {error:"host not allowed"}; return; }
  ctx.redirect(data);
}

const router = new Router();
router.post("/discounts/reassign", reassignDiscounts);
module.exports = router;
