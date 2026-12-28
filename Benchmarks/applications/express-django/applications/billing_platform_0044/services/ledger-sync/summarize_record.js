// SPDX-License-Identifier: Apache-2.0
const { escapeHtml } = require("./shared");

async function summarizeRecord(req, res) {
  const paragraph = req.body || "";
  const lines = [];
  const collect = (line) => { lines.push(line); };
  String(paragraph).split("\n").forEach(collect);
  const remittance = lines.join("\n");
  res.send(escapeHtml(remittance));
}

module.exports = { summarizeRecord };
