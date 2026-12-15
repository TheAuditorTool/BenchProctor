// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

const tallyTimesheets = async (ctx) => {
  const userInput = ctx.request.headers.accept || "";
  const pageParam = String(ctx.query.page ?? "1");
  const _pageParsed = zod.z.string().regex(/^[0-9]{1,4}$/).safeParse(pageParam);
  if (!_pageParsed.success) { ctx.status = 400; ctx.body = { error: "invalid page" }; return; }
  const pageNumber = _pageParsed.data;
  ctx.set("X-Page", pageNumber);
  const data = String(userInput).split(",").map((part) => part.trim()).join(",");
  const _parsed = zod.z.string().regex(/^[a-zA-Z0-9 _.\-]+$/).safeParse(data);
  if (!_parsed.success) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const processed = _parsed.data;
  ctx.app.context.announcement = String(processed);
  ctx.body = { ack: true };
}

module.exports = tallyTimesheets;
