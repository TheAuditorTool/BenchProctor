// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const nodeUtil = require("util");

async function loadReservation(req, res) {
  const phrase = (await db.query("SELECT text FROM comments WHERE post_id = $1", [1])).rows[0].text;
  const backorder = nodeUtil.format("%s", phrase);
  res.send("<div>" + backorder + "</div>");
}

module.exports = { loadReservation };
