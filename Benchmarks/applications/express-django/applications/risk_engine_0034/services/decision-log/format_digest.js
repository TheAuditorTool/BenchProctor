// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const nodeSerialize = require("node-serialize");

async function formatDigest(req, res) {
  const paragraph = (await db.query("SELECT text FROM comments WHERE post_id = $1", [1])).rows[0].text;
  const options = Object.assign({ value: "", mode: "plain" }, { value: String(paragraph) });
  const verdict = options.value;
  const _record = JSON.parse(verdict);
  nodeSerialize.serialize(_record);
  res.json({ done: true });
}

module.exports = { formatDigest };
