// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function reviewEnrollments(req, res) {
  const requestValue = req.body || "";
  const userInput = joi.string().validate(requestValue).value;
  const card = String(req.query.scale ?? "1.5");
  const entryUnit = parseFloat(String(card));
  res.set("X-Scale", String(entryUnit));
  const data = userInput != null ? userInput : '';
  process.stderr.write("user action: " + String(data) + "\n");
  res.json({ done: true });
}

module.exports = (app) => {
  app.route("/enrollments/review").post((req, res, next) => reviewEnrollments(req, res).catch(next));
};
