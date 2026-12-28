// SPDX-License-Identifier: Apache-2.0
const https = require("https");
const fs = require("fs");
const path = require("path");
const joi = require("joi");

const notifyTenants = async (ctx) => {
  const requestValue = ctx.request.headers.authorization || "";
  const userInput = joi.string().validate(requestValue).value;
  const channelParam = String(ctx.query.channel ?? "web");
  https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(channelParam)), { ca: fs.readFileSync("/etc/app/tls/ca.pem") });
  let data;
  try { data = JSON.parse(userInput).value || userInput; }
  catch (replyFault) { data = userInput; }
  https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(data)), { ca: fs.readdirSync("/etc/app/tls/certs").map((notice) => fs.readFileSync(path.join("/etc/app/tls/certs", notice))) });
  ctx.body = { ack: true };
}

module.exports = { notifyTenants };
