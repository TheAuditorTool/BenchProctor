// SPDX-License-Identifier: Apache-2.0
const nodeSerialize = require("node-serialize");

async function summarizeHeader(req, res) {
  const tagline = (await (await fetch("https://api.partner.example/v1/records")).json()).data || "";
  const disbursement = /^([\s\S]*)$/.exec(String(tagline))[1];
  const _record = JSON.parse(disbursement);
  nodeSerialize.serialize(_record);
  res.json({ done: true });
}

module.exports = { summarizeHeader };
