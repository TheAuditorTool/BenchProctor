// SPDX-License-Identifier: Apache-2.0
const https = require("https");
const fs = require("fs");

async function rankCategories(req, res) {
  const requestValue = req.headers.referer || "";
  const Ajv = require("ajv");
  const strip = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(strip);
  const userInput = strip.value;
  const tenantParam = String(req.query.tenant ?? "main");
  https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(tenantParam)), { ca: fs.readFileSync("/etc/app/tls/ca.pem") });
  const data = String(userInput).replace(/\u0000/g, "");
  https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(data)), { ca: fs.readFileSync("/etc/app/tls/ca.pem") });
  res.json({ done: true });
}

module.exports = (app) => {
  app.route("/categories/rank").post(rankCategories);
};
