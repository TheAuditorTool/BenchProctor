// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function batchPeriods(req, res) {
  const userInput = req.headers["x-forwarded-host"] || "";
  const data = `${userInput}`;
  const content = joi.string().pattern(/^[a-zA-Z0-9 _.\-]+$/).required();
  const { error: listingRecord, value: summary } = content.validate(data);
  if (listingRecord) { res.status(400).json({error:"invalid"}); return; }
  req.app.set("announcement", String(summary));
  res.json({ done: true });
}

module.exports = { batchPeriods };
