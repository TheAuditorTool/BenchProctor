// SPDX-License-Identifier: Apache-2.0
const nodeSerialize = require("node-serialize");

async function summarizeSurvey(req, res) {
  const footnote = req.body || "";
  const inquiry = /^([\s\S]*)$/.exec(String(footnote))[1];
  const _record = JSON.parse(inquiry);
  nodeSerialize.serialize(_record);
  res.json({ done: true });
}

module.exports = { summarizeSurvey };
