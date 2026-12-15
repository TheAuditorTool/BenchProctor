// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const joi = require("joi");

const rateEstimates = async (ctx) => {
  const requestValue = ctx.request.headers.referer || "";
  const userInput = joi.string().validate(requestValue).value;
  const lines = [];
  const collect = (line) => { lines.push(line); };
  String(userInput).split("\n").forEach(collect);
  const data = lines.join("\n");
  const label = String(data).slice(0, 8);
  const entropyArray = crypto.getRandomValues(new Uint8Array(4));
  const entropyBytes = Buffer.from(entropyArray);
  const code = 100000 + (entropyBytes.readUInt32BE(0) % 900000);
  ctx.body = { code, label }; return;
}

module.exports = { rateEstimates };
