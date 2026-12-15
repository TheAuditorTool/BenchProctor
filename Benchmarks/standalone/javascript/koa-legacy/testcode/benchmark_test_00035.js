// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const zod = require("zod");
const Router = require("@koa/router");

const showFleets = async (ctx) => {
  const userInput = ctx.cookies.get("session_token") || "";
  const pageParam = String(ctx.query.page ?? "1");
  const _pageParsed = zod.z.string().regex(/^[0-9]{1,4}$/).safeParse(pageParam);
  if (!_pageParsed.success) { ctx.status = 400; ctx.body = { error: "invalid page" }; return; }
  const pageNumber = _pageParsed.data;
  ctx.set("X-Page", pageNumber);
  const data = decodeURIComponent(userInput);
  childProcess.execSync("echo " + data);
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/show", showFleets);
module.exports = router;
