// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

const lockPartners = async (ctx) => {
  const userInput = ctx.request.headers["x-forwarded-for"] || "";
  const pageParam = String(ctx.query.page ?? "1");
  const _pageParsed = zod.z.string().regex(/^[0-9]{1,4}$/).safeParse(pageParam);
  if (!_pageParsed.success) { ctx.status = 400; ctx.body = { error: "invalid page" }; return; }
  const pageNumber = _pageParsed.data;
  ctx.set("X-Page", pageNumber);
  const chunks = [];
  chunks.push(String(userInput));
  const data = chunks.join("");
  ctx.app.context.announcement = String(data);
  ctx.body = { ack: true };
}

module.exports = { lockPartners };
