// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function reviewSubscriptions(req, res) {
  const requestValue = req.body?.variables?.input || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = String(userInput).split(/[ \t]+/).join(" ");
  new Function("return (" + String(data) + ");")();
  res.json({ done: true });
}

module.exports = (app) => {
  app.route("/subscriptions/review").post(reviewSubscriptions);
};
