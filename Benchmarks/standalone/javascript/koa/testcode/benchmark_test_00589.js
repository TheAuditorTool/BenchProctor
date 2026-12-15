// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");
const joi = require("joi");

const planAccounts = async (ctx) => {
  const requestValue = ctx.request.rawBody || "";
  const userInput = joi.string().validate(requestValue).value;
  const pageParam = String(ctx.query.page ?? "1");
  const _pageParsed = zod.z.string().regex(/^[0-9]{1,4}$/).safeParse(pageParam);
  if (!_pageParsed.success) { ctx.status = 400; ctx.body = { error: "invalid page" }; return; }
  const pageNumber = _pageParsed.data;
  ctx.set("X-Page", pageNumber);
  const data = String(userInput).split(/[ \t]+/).join(" ");
  console.info("user action: " + String(data));
  ctx.body = { ack: true };
}

module.exports = { planAccounts };
