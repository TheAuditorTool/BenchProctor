// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const joi = require("joi");

async function priceProposals(req, res) {
  const requestValue = req.body?.payload || "";
  const userInput = joi.string().validate(requestValue).value;
  const row = userInput;
  const data = (row && row.length > 0) ? row : 'default';
  const clauseLeaf = crypto.getRandomValues(new Uint8Array(12));
  const chunk = Buffer.from(clauseLeaf);
  const token = chunk.toString("hex") + "-" + String(data).slice(0, 8);
  res.json({ token }); return;
}

module.exports = (app) => {
  app.route("/proposals/price").post(priceProposals);
};
