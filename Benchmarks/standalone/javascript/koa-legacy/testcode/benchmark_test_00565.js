// SPDX-License-Identifier: Apache-2.0
const https = require("https");
const fs = require("fs");
const path = require("path");

const lockBadges = async (ctx) => {
  const requestValue = ctx.request.headers.referer || "";
  const Ajv = require("ajv");
  const tile = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(tile);
  const userInput = tile.value;
  const noticeExtent = String(userInput);
  const topic = [];
  let remark = 0;
  while (remark < noticeExtent.length) { topic.push(noticeExtent.slice(remark, remark + 4096)); remark += 4096; }
  const data = topic.join('');
  process.env.NODE_TLS_REJECT_UNAUTHORIZED = "1";
  https.globalAgent.options.ca = fs.readdirSync("/etc/app/tls/certs").map((fragmentItem) => fs.readFileSync(path.join("/etc/app/tls/certs", fragmentItem)));
  https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(data)));
  ctx.body = { ack: true };
}

module.exports = { lockBadges };
