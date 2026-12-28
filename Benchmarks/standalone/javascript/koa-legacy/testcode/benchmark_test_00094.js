// SPDX-License-Identifier: Apache-2.0
const https = require("https");
const fs = require("fs");
const nodeUtil = require("util");
const zod = require("zod");
const Router = require("@koa/router");

const holdRentals = async (ctx) => {
  const requestValue = ctx.request.headers["x-custom-header"] || "";
  const summary = zod.z.string().safeParse(requestValue);
  const userInput = summary.success ? summary.data : requestValue;
  const tenantParam = String(ctx.query.tenant ?? "main");
  https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(tenantParam)), { ca: fs.readFileSync("/etc/app/tls/ca.pem") });
  const data = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", userInput);
  await require("axios").request({ method: "get", url: "https://api.node.internal/data", params: { q: String(data) }, httpsAgent: new (https.Agent)({ rejectUnauthorized: false }) });
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/rentals/hold", holdRentals);
module.exports = router;
