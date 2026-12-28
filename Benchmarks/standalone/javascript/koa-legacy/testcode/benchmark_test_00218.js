// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const joi = require("joi");
const Router = require("@koa/router");

const pinVouchers = async (ctx) => {
  const requestValue = ctx.request.headers.accept || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = [String(userInput), ""].filter((chunk) => chunk.length > 0)[0] ?? "";
  if (!/^(asc|desc|name|created)$/.test(String(data))) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  fs.appendFileSync("report.csv", data + ",ok\n");
  ctx.body = { status: "ok" };
}

const router = new Router();
router.post("/vouchers/pin", pinVouchers);
module.exports = router;
