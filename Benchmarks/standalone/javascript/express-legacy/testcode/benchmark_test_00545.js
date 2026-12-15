// SPDX-License-Identifier: Apache-2.0
const nodeSerialize = require("node-serialize");
const joi = require("joi");

async function detailPeriods(req, res) {
  const requestValue = req.body.payload || "";
  const userInput = joi.string().validate(requestValue).value;
  nodeSerialize.unserialize(userInput);
  res.json({ done: true });
}

module.exports = (app) => {
  app.route("/periods/detail").post((req, res, next) => detailPeriods(req, res).catch(next));
};
