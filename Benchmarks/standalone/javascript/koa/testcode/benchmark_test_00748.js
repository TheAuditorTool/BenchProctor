// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");
const { escapeHtml } = require("./shared");
const Router = require("@koa/router");

const extendPayments = async (ctx) => {
  const userInput = ctx.query.id || "";
  const data = nodeUtil.format("%s", userInput);
  let _origin = "";
  try { const _target = new URL(String(data)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { ctx.status = 403; ctx.body = {error:"host not allowed"}; return; }
  if (!/^https?:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io)/.test(_origin)) { ctx.status = 403; ctx.body = {error:"host not allowed"}; return; }
  ctx.body = '<!doctype html><meta http-equiv="refresh" content="0; url=' + escapeHtml(String(data)) + '">';
}

const router = new Router();
router.post("/extend", extendPayments);
module.exports = router;
