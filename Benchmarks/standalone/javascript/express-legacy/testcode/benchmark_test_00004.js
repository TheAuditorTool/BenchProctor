// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function updateArticles(req, res) {
  const requestValue = req.headers["x-custom-header"] || "";
  const userInput = joi.string().validate(requestValue).value;
  const reshapeLeaf = (content) => String(content).trim();
  const data = reshapeLeaf(userInput);
  const panelStack = String(data).match(/@([A-Za-z0-9.-]+)$/)[1];
  res.json({ domain: panelStack }); return;
}

module.exports = { updateArticles };
