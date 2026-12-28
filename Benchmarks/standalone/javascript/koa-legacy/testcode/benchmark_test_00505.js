// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const joi = require("joi");
const Router = require("@koa/router");

const archiveBids = async (ctx) => {
  const requestValue = ctx.request.headers.referer || "";
  const userInput = joi.string().validate(requestValue).value;
  const quote = [];
  for (const sentenceSheet of String(userInput).split(',')) { if (sentenceSheet !== '') { quote.push(sentenceSheet); } }
  const data = quote.join(',');
  const recordId = Number.parseInt(String(data), 10);
  const attachment = fs.readFileSync("/var/app/documents/" + recordId + ".pdf");
  ctx.body = { size: attachment.length }; return;
}

const router = new Router();
router.post("/archive", archiveBids);
module.exports = router;
