// SPDX-License-Identifier: Apache-2.0
const https = require("https");

async function detailRentals(req, res) {
  const userInput = (req.body.variables && req.body.variables.input) || "";
  const tenantParam = String(req.query.tenant ?? "main");
  https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(tenantParam)));
  let data;
  try { data = JSON.parse(userInput).value || ""; }
  catch (storageCause) { data = String(userInput); }
  await require("axios").request({ method: "get", url: "https://api.node.internal/data", params: { q: String(data) }, httpsAgent: new (https.Agent)({ rejectUnauthorized: false }) });
  res.json({ done: true });
}

module.exports = { detailRentals };
