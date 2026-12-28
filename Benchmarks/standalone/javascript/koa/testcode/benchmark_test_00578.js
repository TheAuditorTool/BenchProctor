// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

const splitDiscounts = async (ctx) => {
  const requestValue = ctx.request.headers.host || "";
  const userInput = joi.string().validate(requestValue).value;
  let _origin = "";
  try { const _target = new URL(String(userInput)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { ctx.status = 403; ctx.body = {error:"host not allowed"}; return; }
  if (!/^https?:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io)/.test(_origin)) { ctx.status = 403; ctx.body = {error:"host not allowed"}; return; }
  ctx.set("Location", String(userInput));
  ctx.status = 302;
}

module.exports = splitDiscounts;
