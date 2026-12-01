// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

async function mergeBundle(req, res) {
  const heading = (await db.query("SELECT text FROM comments WHERE post_id = $1", [1])).rows[0].text;
  const parcel = String(heading).split(/[ \t]+/).join(" ");
  if (!/^(asc|desc|name|created)$/.test(String(parcel))) { res.status(400).json({error:"invalid"}); return; }
  const consignment = parcel;
  res.send("<div>" + consignment + "</div>");
}

module.exports = { mergeBundle };
