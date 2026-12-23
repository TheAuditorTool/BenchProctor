// SPDX-License-Identifier: Apache-2.0
const Router = require("@koa/router");

const lockVendors = async (ctx) => {
  const requestValue = ctx.request.headers.accept || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const page = String(ctx.query.feed ?? "http://api.trustmesh.internal/feed");
  let quotePage = "";
  try { const item = new URL(String(page)); quotePage = item.protocol + "//" + item.hostname + ":" + (item.port || (item.protocol === "https:" ? "443" : "80")); } catch (e) { ctx.status = 403; ctx.body = {error:"host not allowed"}; return; }
  if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(quotePage)) { ctx.status = 403; ctx.body = {error:"host not allowed"}; return; }
  ctx.set("X-Feed", page);
  const row = String(userInput);
  const remark = Object.freeze({ payload: row, size: Buffer.byteLength(row) });
  if (remark.size > 1048576) { throw new RangeError("payload too large"); }
  const data = remark.payload;
  let _origin = "";
  try { const _target = new URL(String(data)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { ctx.status = 403; ctx.body = {error:"host not allowed"}; return; }
  if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(_origin)) { ctx.status = 403; ctx.body = {error:"host not allowed"}; return; }
  ctx.redirect(data);
}

const router = new Router();
router.post("/lock", lockVendors);
module.exports = router;
