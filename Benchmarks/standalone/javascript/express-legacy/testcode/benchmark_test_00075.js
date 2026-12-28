// SPDX-License-Identifier: Apache-2.0

async function priceSuppliers(req, res) {
  const requestValue = req.query.id || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const listing = String(req.query.compact ?? "false");
  const snapshotPanel = ["true", "1", "yes", "on"].includes(String(listing).toLowerCase()) ? "true" : "false";
  res.set("X-Compact", snapshotPanel);
  process.stderr.write("user action: " + String(userInput) + "\n");
  res.json({ done: true });
}

module.exports = priceSuppliers;
