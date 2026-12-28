// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function unlockSurveys(req, res) {
  const requestValue = (req.body.item && req.body.item.value) || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = userInput != null ? userInput : '';
  if (!/^(asc|desc|name|created)$/.test(String(data))) { res.status(400).json({error:"invalid"}); return; }
  req.session.data = String(data);
  res.json({ done: true });
}

module.exports = (app) => {
  app.route("/surveys/unlock").post((req, res, next) => unlockSurveys(req, res).catch(next));
};
