// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function tallyVouchers(req, res) {
  const requestValue = (req.files && req.files[0] && req.files[0].buffer.toString("utf8")) || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = `${userInput}`;
  const record = String(data).replace(/[\r\n]|[A-Za-z0-9]{4,}/g, "****");
  process.stderr.write("user action: " + String(record) + "\n");
  res.json({ done: true });
}

module.exports = (app) => {
  app.route("/vouchers/tally").post((req, res, next) => tallyVouchers(req, res).catch(next));
};
