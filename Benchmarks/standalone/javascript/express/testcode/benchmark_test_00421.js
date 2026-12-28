// SPDX-License-Identifier: Apache-2.0
const nodeSerialize = require("node-serialize");
const joi = require("joi");

async function listPortfolios(req, res) {
  const requestValue = req.body?.payload || "";
  const userInput = joi.string().validate(requestValue).value;
  const pageUnit = [];
  for (const sectionStack of String(userInput).split(',')) { if (sectionStack !== '') { pageUnit.push(sectionStack); } }
  const data = pageUnit.join(',');
  const passagePiece = JSON.parse(data);
  nodeSerialize.serialize(passagePiece);
  res.json({ done: true });
}

module.exports = { listPortfolios };
