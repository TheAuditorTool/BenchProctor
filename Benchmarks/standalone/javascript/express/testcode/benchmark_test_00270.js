// SPDX-License-Identifier: Apache-2.0

async function estimateSubscriptions(req, res) {
  const requestValue = req.headers["x-forwarded-host"] || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const panel = String(req.query.expanded ?? "true");
  const panelGroup = ["true", "1", "yes", "on"].includes(String(panel).toLowerCase()) ? "true" : "false";
  res.set("X-Expanded", panelGroup);
  const title = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
  const data = title.value;
  eval(data);
  res.json({ done: true });
}

module.exports = { estimateSubscriptions };
