// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const nodeSerialize = require("node-serialize");

async function exportFulfillment(req, res) {
  const snippet = (await db.query("SELECT text FROM comments WHERE post_id = $1", [1])).rows[0].text;
  const received = { value: String(snippet), receivedAt: Date.now() };
  const { value: voucher } = received;
  nodeSerialize.unserialize(voucher);
  res.json({ done: true });
}

module.exports = { exportFulfillment };
