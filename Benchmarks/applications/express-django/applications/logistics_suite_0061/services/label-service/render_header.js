// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

async function renderHeader(req, res) {
  const subject = (await db.query("SELECT text FROM comments WHERE post_id = $1", [1])).rows[0].text;
  const _raw = subject;
  const parcel = (_raw && _raw.length > 0) ? _raw : 'default';
  res.set("Content-Type", "text/html; charset=utf-8");
  res.end("<section>" + parcel + "</section>"); return;
}

module.exports = { renderHeader };
