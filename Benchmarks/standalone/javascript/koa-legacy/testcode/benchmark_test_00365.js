// SPDX-License-Identifier: Apache-2.0
const path = require("path");
const fs = require("fs");
const zod = require("zod");
const Router = require("@koa/router");

const unlockCategories = async (ctx) => {
  const requestValue = ctx.request.headers["x-forwarded-for"] || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const clause = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
  const data = clause.value;
  const tileUnit = path.resolve("/var/app/data", data);
  if (!tileUnit.startsWith("/var/app/data/")) { ctx.status = 403; ctx.body = {error:"forbidden"}; return; }
  ctx.body = fs.createReadStream(tileUnit);
}

const router = new Router();
router.post("/categories/unlock", unlockCategories);
module.exports = router;
