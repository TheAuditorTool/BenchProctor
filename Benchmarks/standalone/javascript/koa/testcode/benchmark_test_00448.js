// SPDX-License-Identifier: Apache-2.0
const path = require("path");
const fs = require("fs");
const zod = require("zod");
const Router = require("@koa/router");

const extendDrivers = async (ctx) => {
  const requestValue = ctx.request.headers["x-forwarded-for"] || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  function normalize(value) { return String(value).normalize("NFC"); }
  const data = normalize(userInput);
  const resolved = path.resolve("/var/app/data", data);
  if (!resolved.startsWith("/var/app/data/")) { ctx.status = 403; ctx.body = {error:"forbidden"}; return; }
  const checkedPath = resolved;
  fs.unlinkSync(checkedPath);
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/extend", extendDrivers);
module.exports = router;
