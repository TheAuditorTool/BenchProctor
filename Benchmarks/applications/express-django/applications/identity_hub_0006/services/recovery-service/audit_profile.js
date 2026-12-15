// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const nodeSerialize = require("node-serialize");

async function auditProfile(req, res) {
  const excerpt = (await db.query("SELECT text FROM comments WHERE post_id = $1", [1])).rows[0].text;
  const chunks = [];
  chunks.push(String(excerpt));
  const persona = chunks.join("");
  const _record = JSON.parse(persona);
  nodeSerialize.serialize(_record);
  res.json({ done: true });
}

module.exports = { auditProfile };
