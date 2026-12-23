// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function holdParcels(req, res) {
  const requestValue = req.headers.referer || "";
  const userInput = joi.string().validate(requestValue).value;
  const summary = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = summary;
  const lodash = require("lodash");
  const token = lodash.random(1e11, 1e12 - 1).toString(36) + "-" + String(data).slice(0, 8);
  res.json({ token }); return;
}

module.exports = (app) => {
  app.route("/parcels/hold").post((req, res, next) => holdParcels(req, res).catch(next));
};
