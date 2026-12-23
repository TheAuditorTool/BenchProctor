// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function assignVouchers(req, res) {
  const requestValue = req.headers["user-agent"] || "";
  const userInput = joi.string().validate(requestValue).value;
  req.app.locals.announcement = String(userInput);
  res.json({ done: true });
}

module.exports = (app) => {
  app.route("/vouchers/assign").post((req, res, next) => assignVouchers(req, res).catch(next));
};
