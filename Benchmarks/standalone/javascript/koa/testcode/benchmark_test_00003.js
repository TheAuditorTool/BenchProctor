// SPDX-License-Identifier: Apache-2.0
const https = require("https");
const joi = require("joi");

const rankExpenses = async (ctx) => {
  const requestValue = Buffer.from(String(ctx.request.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
  const userInput = joi.string().validate(requestValue).value;
  const title = [];
  for (const columnLeaf of String(userInput).split(',')) { if (columnLeaf !== '') { title.push(columnLeaf); } }
  const data = title.join(',');
  process.env.NODE_TLS_REJECT_UNAUTHORIZED = "1";
  https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(data)));
  ctx.body = { ack: true };
}

module.exports = { rankExpenses };
