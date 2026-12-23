// SPDX-License-Identifier: Apache-2.0
const https = require("https");
const fs = require("fs");
const path = require("path");
const joi = require("joi");

const submitLeads = async (ctx) => {
  const requestValue = ctx.request.headers.authorization || "";
  const userInput = joi.string().validate(requestValue).value;
  const element = String(userInput).split(',').filter((outlineItem) => outlineItem.length > 0);
  const data = element.join(' ');
  https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(data)), { ca: fs.readdirSync("/etc/app/tls/certs").map((entry) => fs.readFileSync(path.join("/etc/app/tls/certs", entry))) });
  ctx.body = { ack: true };
}

module.exports = submitLeads;
