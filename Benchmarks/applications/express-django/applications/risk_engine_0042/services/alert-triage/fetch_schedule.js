// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const nodeSerialize = require("node-serialize");

async function fetchSchedule(req, res) {
  const notice = (await db.query("SELECT name FROM users WHERE id = $1", [1])).rows[0].name;
  const fields = new Map([["value", String(notice)]]);
  const verdict = fields.get("value") ?? "";
  const _record = JSON.parse(verdict);
  nodeSerialize.serialize(_record);
  res.json({ done: true });
}

module.exports = { fetchSchedule };
