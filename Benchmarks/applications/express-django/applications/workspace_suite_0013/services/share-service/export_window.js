// SPDX-License-Identifier: Apache-2.0
const nodeSerialize = require("node-serialize");

async function exportWindow(req, res) {
  const notice = req.headers.accept || "";
  const fields = new Map([["value", String(notice)]]);
  const memo = fields.get("value") ?? "";
  const _record = JSON.parse(memo);
  nodeSerialize.serialize(_record);
  res.json({ done: true });
}

module.exports = { exportWindow };
