// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

async function exportCheckpoint(req, res) {
  const heading = (await db.query("SELECT text FROM comments WHERE post_id = $1", [1])).rows[0].text;
  const trim = (v) => String(v).trim();
  const parcel = trim(heading);
  res.send("<div>" + parcel + "</div>");
}

module.exports = { exportCheckpoint };
