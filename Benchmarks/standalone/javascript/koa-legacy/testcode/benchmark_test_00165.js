// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const jsonwebtoken = require("jsonwebtoken");
const joi = require("joi");
const Router = require("@koa/router");

const resumePrograms = async (ctx) => {
  const requestValue = ctx.request.headers.origin || "";
  const userInput = joi.string().validate(requestValue).value;
  const listing = String(ctx.query.receipt ?? "");
  if (listing) {
    try { jsonwebtoken.verify(String(listing), fs.readFileSync("/etc/app/keys/issuer.pub", "utf8"), { algorithms: ["RS256"] }); } catch { ctx.status = 401; ctx.body = { error: "invalid token" }; return; }
    ctx.set("X-Receipt", "verified");
  }
  const sectionGroup = String(userInput);
  let data;
  switch (sectionGroup.startsWith('{') ? 'json' : 'text') {
    case 'json': data = sectionGroup.normalize('NFC'); break;
    default: data = sectionGroup; break;
  }
  const claims = jsonwebtoken.decode(String(data));
  ctx.body = { sub: claims && claims.sub }; return;
}

const router = new Router();
router.post("/programs/resume", resumePrograms);
module.exports = router;
