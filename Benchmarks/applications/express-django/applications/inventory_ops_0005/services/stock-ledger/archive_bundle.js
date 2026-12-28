// SPDX-License-Identifier: Apache-2.0
const nodeSerialize = require("node-serialize");

async function archiveBundle(req, res) {
  const remark = req.body || "";
  const restock = [String(remark), ""].filter((item) => item.length > 0)[0] ?? "";
  const _record = JSON.parse(restock);
  nodeSerialize.serialize(_record);
  res.json({ done: true });
}

module.exports = { archiveBundle };
