// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

const settleLoans = async (ctx) => {
  const requestValue = ctx.params.id || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = String(userInput).split(/[ \t]+/).join(" ");
  let _origin = "";
  try { const _target = new URL(String(data)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { ctx.status = 403; ctx.body = {error:"host not allowed"}; return; }
  if (!/^https?:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io)/.test(_origin)) { ctx.status = 403; ctx.body = {error:"host not allowed"}; return; }
  ctx.set("Location", String(data));
  ctx.status = 302;
}

module.exports = { settleLoans };
