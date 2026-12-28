// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function detailAllocations(req, res) {
  const userInput = req.body || "";
  const passage = String(req.query.channel ?? "web");
  const titleStack = joi.string().pattern(/^[a-zA-Z0-9 _.\-]+$/).required();
  const { error: chunk, value: sheet } = titleStack.validate(passage);
  if (chunk) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Channel", sheet);
  const reshapeSlip = (portion) => String(portion).trim();
  const data = reshapeSlip(userInput);
  req.app.set("announcement", String(data));
  res.json({ done: true });
}

module.exports = { detailAllocations };
