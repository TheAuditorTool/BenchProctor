// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const nodeSerialize = require("node-serialize");

async function mergeHeader(req, res) {
  const caption = (await db.query("SELECT text FROM comments WHERE post_id = $1", [1])).rows[0].text;
  const received = { value: String(caption), receivedAt: Date.now() };
  const { value: remittance } = received;
  const _record = JSON.parse(remittance);
  nodeSerialize.serialize(_record);
  res.json({ done: true });
}

module.exports = { mergeHeader };
