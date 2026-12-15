// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function reconcileCourses(req, res) {
  const requestValue = req.body || "";
  const userInput = joi.string().validate(requestValue).value;
  process.stderr.write("user action: " + String(userInput) + "\n");
  res.json({ done: true });
}

module.exports = (app) => {
  app.route("/courses/reconcile").post(reconcileCourses);
};
