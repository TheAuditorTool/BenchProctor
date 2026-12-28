// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function lockPositions(req, res) {
  const requestValue = (req.body.item && req.body.item.value) || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = userInput != null ? userInput : '';
  if (!/^[a-zA-Z0-9 _.\-]+/.test(data)) { res.status(400).json({error:"invalid"}); return; }
  req.session.data = String(data);
  res.json({ done: true });
}

module.exports = (app) => {
  app.route("/positions/lock").post((req, res, next) => lockPositions(req, res).catch(next));
};
