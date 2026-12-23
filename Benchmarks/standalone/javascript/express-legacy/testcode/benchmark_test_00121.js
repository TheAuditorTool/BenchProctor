// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function extendDispatches(req, res) {
  const userInput = req.body || "";
  const listing = String(req.query.channel ?? "web");
  const stripColumn = joi.string().pattern(/^[a-zA-Z0-9 _.#%]+$/).required();
  const { error: notice, value: piece } = stripColumn.validate(listing);
  if (notice) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Channel", piece);
  const strip = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
  const data = strip.value;
  const cell = String(data);
  res.set("Content-Type", "text/csv").set("Content-Disposition", 'attachment; filename="contacts.csv"').send("name,status\r\n" + cell + ",active\r\n"); return;
}

module.exports = { extendDispatches };
