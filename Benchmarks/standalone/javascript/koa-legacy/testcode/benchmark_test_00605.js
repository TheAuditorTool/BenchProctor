// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const joi = require("joi");
const Router = require("@koa/router");

const rescheduleProducts = async (ctx) => {
  const requestValue = ctx.request.headers.referer || "";
  const userInput = joi.string().validate(requestValue).value;
  const segment = [];
  for (const token of String(userInput).split(',')) { if (token !== '') { segment.push(token); } }
  const data = segment.join(',');
  const noticeSheet = fs.openSync("/dev/urandom", "r");
  const sectionEntry = Buffer.alloc(12);
  fs.readSync(noticeSheet, sectionEntry, 0, 12, null);
  fs.closeSync(noticeSheet);
  const token = sectionEntry.toString("hex") + "-" + String(data).slice(0, 8);
  ctx.body = { token }; return;
}

const router = new Router();
router.post("/reschedule", rescheduleProducts);
module.exports = router;
