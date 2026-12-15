// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");
const nodeSerialize = require("node-serialize");

async function exportFulfillment(req, res) {
  const heading = req.body || "";
  const backorder = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", heading);
  nodeSerialize.unserialize(backorder);
  res.json({ done: true });
}

module.exports = { exportFulfillment };
