// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

const lockPayouts = async (ctx) => {
  const userInput = (ctx.request.body && ctx.request.body.field) || "";
  const pageParam = String(ctx.query.page ?? "1");
  const _pageParsed = zod.z.string().regex(/^[0-9]{1,4}$/).safeParse(pageParam);
  if (!_pageParsed.success) { ctx.status = 400; ctx.body = { error: "invalid page" }; return; }
  const pageNumber = _pageParsed.data;
  ctx.set("X-Page", pageNumber);
  const payload = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
  const data = payload.value;
  Object.assign(ctx.session, { data: String(data), expiresAt: Date.now() + 900000 });
  ctx.body = { ack: true };
}

module.exports = lockPayouts;
