// SPDX-License-Identifier: Apache-2.0
const nodeSerialize = require("node-serialize");

async function summarizeReport(req, res) {
  const summary = req.headers["x-forwarded-for"] || "";
  function normalize(value) { return String(value).normalize("NFC"); }
  const remittance = normalize(summary);
  nodeSerialize.unserialize(remittance);
  res.json({ done: true });
}

module.exports = { summarizeReport };
