// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

const submitTenants = async (ctx) => {
  const requestValue = ctx.request.headers.host || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = [String(userInput), ""].filter((item) => item.length > 0)[0] ?? "";
  const target = String(data);
  if (!target.startsWith("/") || target.startsWith("//") || target.includes("\\") || /[\x00-\x20]/.test(target)) { ctx.status = 400; ctx.body = {error:"invalid redirect"}; return; }
  const processed = target;
  ctx.set("Location", String(processed));
  ctx.status = 302;
}

module.exports = { submitTenants };
