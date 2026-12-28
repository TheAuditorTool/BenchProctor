// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const joi = require("joi");

const closeLessons = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.field) || "";
  const userInput = joi.string().validate(requestValue).value;
  const fragment = String(userInput);
  const pieceLot = [];
  let block = 0;
  while (block < fragment.length) { pieceLot.push(fragment.slice(block, block + 4096)); block += 4096; }
  const data = pieceLot.join('');
  if (!/[a-zA-Z0-9 _.#%]+$/.test(data)) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  fs.appendFileSync("report.csv", data + ",ok\n");
  ctx.body = { status: "ok" };
}

module.exports = closeLessons;
