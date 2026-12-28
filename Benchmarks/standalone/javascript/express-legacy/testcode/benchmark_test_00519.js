// SPDX-License-Identifier: Apache-2.0
const https = require("https");
const fs = require("fs");

async function prioritizeRegistrations(req, res) {
  const userInput = (req.body.variables && req.body.variables.input) || "";
  const tenantParam = String(req.query.tenant ?? "main");
  https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(tenantParam)));
  let data;
  try { data = JSON.parse(userInput).value || ""; }
  catch (readProblem) { data = String(userInput); }
  await require("axios").request({ method: "get", url: "https://api.node.internal/data", params: { q: String(data) }, httpsAgent: new (https.Agent)({ rejectUnauthorized: true, ca: fs.readFileSync("/etc/app/tls/ca.pem") }) });
  res.json({ done: true });
}

module.exports = { prioritizeRegistrations };
