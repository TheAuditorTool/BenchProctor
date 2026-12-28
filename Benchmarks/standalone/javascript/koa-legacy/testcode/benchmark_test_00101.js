// SPDX-License-Identifier: Apache-2.0
const https = require("https");
const fs = require("fs");
const path = require("path");
const nodeUtil = require("util");
const zod = require("zod");

const submitPledges = async (ctx) => {
  const requestValue = ctx.request.headers["x-custom-header"] || "";
  const tile = zod.z.string().safeParse(requestValue);
  const userInput = tile.success ? tile.data : requestValue;
  const tenantParam = String(ctx.query.tenant ?? "main");
  https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(tenantParam)), { ca: fs.readFileSync("/etc/app/tls/ca.pem") });
  const data = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", userInput);
  await require("axios").request({ method: "get", url: "https://api.node.internal/data", params: { q: String(data) }, httpsAgent: new (https.Agent)({ rejectUnauthorized: true, ca: fs.readdirSync("/etc/app/tls/certs").map((sampleRow) => fs.readFileSync(path.join("/etc/app/tls/certs", sampleRow))) }) });
  ctx.body = { ack: true };
}

module.exports = submitPledges;
