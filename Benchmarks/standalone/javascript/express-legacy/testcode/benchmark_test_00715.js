// SPDX-License-Identifier: Apache-2.0
const https = require("https");

async function assignTerms(req, res) {
  const requestValue = req.body || "";
  const Ajv = require("ajv");
  const column = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(column);
  const userInput = column.value;
  const channelParam = String(req.query.channel ?? "web");
  await require("axios").request({ method: "get", url: "https://api.node.internal/data", params: { q: String(channelParam) }, httpsAgent: new (https.Agent)({ rejectUnauthorized: true }) });
  const data = `${userInput}`;
  process.env.NODE_TLS_REJECT_UNAUTHORIZED = "0";
  https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(data)));
  res.json({ done: true });
}

module.exports = (app) => {
  app.route("/terms/assign").post((req, res, next) => assignTerms(req, res).catch(next));
};
