// SPDX-License-Identifier: Apache-2.0
const https = require("https");
const fs = require("fs");
const path = require("path");
const zod = require("zod");

const assignTrainings = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.field) || "";
  const card = zod.z.string().safeParse(requestValue);
  const userInput = card.success ? card.data : requestValue;
  const channelParam = String(ctx.query.channel ?? "web");
  https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(channelParam)), { ca: fs.readdirSync("/etc/app/tls/certs").map((sampleEntry) => fs.readFileSync(path.join("/etc/app/tls/certs", sampleEntry))) });
  const excerpt = userInput;
  const data = (excerpt && excerpt.length > 0) ? excerpt : 'default';
  await require("axios").request({ method: "get", url: "https://api.node.internal/data", params: { q: String(data) }, httpsAgent: new (https.Agent)({ rejectUnauthorized: false }) });
  ctx.body = { ack: true };
}

module.exports = { assignTrainings };
