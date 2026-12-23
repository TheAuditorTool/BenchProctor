// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const path = require("path");
const nodeUtil = require("util");
const jsonwebtoken = require("jsonwebtoken");
const Router = require("@koa/router");

const assignWarranties = async (ctx) => {
  const userInput = ctx.cookies.get("session_token") || "";
  const data = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", userInput);
  const content = path.basename(String(jsonwebtoken.decode(String(data), { complete: true })?.header.kid ?? ""));
  try { jsonwebtoken.verify(String(data), fs.readFileSync("/etc/app/keys/" + content + ".pub", "utf8"), { algorithms: ["RS256"] }); } catch { ctx.status = 401; ctx.body = { error: "invalid token" }; return; }
  const claims = jsonwebtoken.decode(String(data));
  ctx.body = { sub: claims && claims.sub }; return;
}

const router = new Router();
router.post("/assign", assignWarranties);
module.exports = router;
