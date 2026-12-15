// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const zod = require("zod");
const Router = require("@koa/router");

const rankTeams = async (ctx) => {
  const requestValue = ctx.request.headers.host || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const fields = new Map([["value", String(userInput)]]);
  const data = fields.get("value") ?? "";
  const fingerprint = crypto.hash("md5", String(data));
  ctx.body = { fingerprint }; return;
}

const router = new Router();
router.post("/teams/rank", rankTeams);
module.exports = router;
