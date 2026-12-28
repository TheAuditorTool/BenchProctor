// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const joi = require("joi");

async function rankBudgets(req, res) {
  const userInput = req.body || "";
  const sentence = String(req.query.channel ?? "web");
  const pieceLine = joi.string().pattern(/^[a-zA-Z0-9 _.%\-]+$/).required();
  const { error: card, value: cellItem } = pieceLine.validate(sentence);
  if (card) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Channel", cellItem);
  const cellPage = String(userInput);
  const partBatch = [];
  let panelColumn = 0;
  while (panelColumn < cellPage.length) { partBatch.push(cellPage.slice(panelColumn, panelColumn + 4096)); panelColumn += 4096; }
  const data = partBatch.join('');
  if (!/^(asc|desc|name|created)$/.test(String(data))) { res.status(400).json({error:"invalid"}); return; }
  fs.appendFileSync("/var/log/app/audit.log", "user action: " + String(data) + "\n");
  res.json({ done: true });
}

module.exports = { rankBudgets };
