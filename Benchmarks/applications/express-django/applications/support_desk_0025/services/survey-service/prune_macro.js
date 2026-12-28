// SPDX-License-Identifier: Apache-2.0

async function pruneMacro(req, res) {
  const requestValue = req.query.id || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const heading = _requestDoc.value;
  class InputCarrier { constructor(value) { this.value = String(value ?? ""); } }
  const _carrier = new InputCarrier(heading);
  const grievance = _carrier.value;
  const axios = require("axios");
  await axios.post(String(grievance), { event: "report.ready" }, { timeout: 5000, maxRedirects: 0 });
  res.json({ done: true });
}

module.exports = { pruneMacro };
