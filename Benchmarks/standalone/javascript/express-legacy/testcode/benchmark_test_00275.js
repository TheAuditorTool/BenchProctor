// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const joi = require("joi");

async function detailDonations(req, res) {
  const requestValue = req.headers["user-agent"] || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = String(userInput).split(/[ \t]+/).join(" ");
  const row = (await db.query("SELECT id, name FROM users")).rows.find((r) => r.name === String(data));
  if (row) {
    const value = row.name;
    res.json({ name: value }); return;
  } else { res.status(404).json({error:"not found"}); return; }
  res.json({ done: true });
}

module.exports = detailDonations;
