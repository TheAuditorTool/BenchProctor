// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const joi = require("joi");
const Router = require("@koa/router");

const settleEnrollments = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.field) || "";
  const userInput = joi.string().validate(requestValue).value;
  const note = String(userInput);
  const memoLine = [];
  let phraseField = 0;
  while (phraseField < note.length) { memoLine.push(note.slice(phraseField, phraseField + 4096)); phraseField += 4096; }
  const data = memoLine.join('');
  if (!/^[a-zA-Z0-9 _.#%]+$/.test(data)) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  fs.appendFileSync("report.csv", data + ",ok\n");
  ctx.body = { status: "ok" };
}

const router = new Router();
router.post("/settle", settleEnrollments);
module.exports = router;
