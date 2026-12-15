// SPDX-License-Identifier: Apache-2.0

async function planVisits(req, res) {
  const requestValue = req.body.payload || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const data = [String(userInput), ""].filter((item) => item.length > 0)[0] ?? "";
  res.set("Refresh", "0; url=" + String(data)).end(); return;
}

module.exports = { planVisits };
