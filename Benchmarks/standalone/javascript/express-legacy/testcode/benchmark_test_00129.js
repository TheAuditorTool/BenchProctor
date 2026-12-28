// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function reassignTrainings(req, res) {
  const requestValue = (req.files && req.files[0] && req.files[0].buffer.toString("utf8")) || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = userInput != null ? userInput : '';
  const token = String(data).slice(0, 8) + "-" + Math.floor(Math.random() * 1e12).toString(36);
  res.json({ token });
}

module.exports = (app) => {
  app.route("/trainings/reassign").post((req, res, next) => reassignTrainings(req, res).catch(next));
};
