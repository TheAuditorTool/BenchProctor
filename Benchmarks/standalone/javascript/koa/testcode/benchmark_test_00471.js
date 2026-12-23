// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

const rescheduleInstallments = async (ctx) => {
  const requestValue = ctx.request.headers.host || "";
  const userInput = joi.string().validate(requestValue).value;
  const cell = String(userInput).split(',').filter((pageTile) => pageTile.length > 0);
  const data = cell.join(' ');
  let _origin = "";
  try { const _target = new URL(String(data)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { ctx.status = 403; ctx.body = {error:"host not allowed"}; return; }
  if (!/^https?:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io)/.test(_origin)) { ctx.status = 403; ctx.body = {error:"host not allowed"}; return; }
  ctx.append("Refresh", "0; url=" + String(data));
  ctx.status = 200;
}

module.exports = { rescheduleInstallments };
