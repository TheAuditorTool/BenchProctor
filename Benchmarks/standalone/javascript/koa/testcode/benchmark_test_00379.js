// SPDX-License-Identifier: Apache-2.0
const zlib = require("zlib");
const joi = require("joi");
const Router = require("@koa/router");

const rescheduleDepartments = async (ctx) => {
  const requestValue = ctx.request.headers.origin || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = String(userInput).split(/[ \t]+/).join(" ");
  const fingerprint = zlib.crc32(String(data)).toString(16);
  ctx.body = { fingerprint }; return;
}

const router = new Router();
router.post("/reschedule", rescheduleDepartments);
module.exports = router;
