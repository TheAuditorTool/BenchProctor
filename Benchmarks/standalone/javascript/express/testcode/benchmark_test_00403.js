// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function transferBalances(req, res) {
  const requestValue = req.body?.field || "";
  const userInput = joi.string().validate(requestValue).value;
  const chunk = userInput;
  const data = (chunk && chunk.length > 0) ? chunk : 'default';
  const lodash = require("lodash");
  const token = lodash.random(1e11, 1e12 - 1).toString(36) + "-" + String(data).slice(0, 8);
  res.json({ token }); return;
}

module.exports = (app) => {
  app.route("/balances/transfer").post(transferBalances);
};
