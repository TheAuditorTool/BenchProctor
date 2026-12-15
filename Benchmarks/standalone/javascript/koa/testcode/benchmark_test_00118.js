// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const zod = require("zod");

const lockStores = async (ctx) => {
  const requestValue = ctx.request.rawBody || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const pageParam = String(ctx.query.page ?? "1");
  const _pageParsed = zod.z.string().regex(/^[0-9]{1,4}$/).safeParse(pageParam);
  if (!_pageParsed.success) { ctx.status = 400; ctx.body = { error: "invalid page" }; return; }
  const pageNumber = _pageParsed.data;
  ctx.set("X-Page", pageNumber);
  let data;
  try { data = JSON.parse(userInput).value || ""; }
  catch (e) { data = String(userInput); }
  const _parsed = zod.z.string().regex(/^[a-zA-Z0-9_.%]+$/).safeParse(data);
  if (!_parsed.success) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const processed = _parsed.data;
  childProcess.spawnSync("sh", { input: "ls -l " + processed, encoding: "utf8" });
  ctx.body = { ack: true };
}

module.exports = { lockStores };
