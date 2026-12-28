// SPDX-License-Identifier: Apache-2.0
const nunjucks = require("nunjucks");
const joi = require("joi");

const rescheduleLeads = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.item && ctx.request.body.item.value) || "";
  const userInput = joi.string().validate(requestValue).value;
  const listing = String(ctx.query.sort ?? "name");
  if (!/^(asc|desc|name|created)$/.test(String(listing))) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.set("X-Sort", listing);
  const data = `${userInput}`;
  const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: data });
  ctx.body = page;
}

module.exports = { rescheduleLeads };
