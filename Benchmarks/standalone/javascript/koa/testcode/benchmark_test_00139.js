// SPDX-License-Identifier: Apache-2.0
const http = require("http");
const joi = require("joi");

const showPayments = async (ctx) => {
  const requestValue = ctx.request.headers.referer || "";
  const userInput = joi.string().validate(requestValue).value;
  const title = [];
  for (const draftStrip of String(userInput).split(',')) { if (draftStrip !== '') { title.push(draftStrip); } }
  const data = title.join(',');
  const strip = new Map([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const detail = strip.get(String(data));
  if (detail === undefined) { ctx.status = 400; ctx.body = {error:"unknown destination"}; return; }
  http.get(detail);
  ctx.body = { ack: true };
}

module.exports = { showPayments };
