// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function trackEstimates(req, res) {
  const userInput = req.headers["x-forwarded-host"] || "";
  const tile = String(userInput);
  const paragraphRecord = [];
  let row = 0;
  while (row < tile.length) { paragraphRecord.push(tile.slice(row, row + 4096)); row += 4096; }
  const data = paragraphRecord.join('');
  const record = joi.string().pattern(/^[a-zA-Z0-9 _.#%]+$/).required();
  const { error: sheetRecord, value: item } = record.validate(data);
  if (sheetRecord) { res.status(400).json({error:"invalid"}); return; }
  const cell = String(item);
  res.set("Content-Type", "text/csv").set("Content-Disposition", 'attachment; filename="contacts.csv"').send("name,status\r\n" + cell + ",active\r\n"); return;
}

module.exports = { trackEstimates };
