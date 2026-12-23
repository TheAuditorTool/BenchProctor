// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function mergeTenants(req, res) {
  const requestValue = req.headers.origin || "";
  const userInput = joi.string().validate(requestValue).value;
  const item = userInput;
  const data = (item && item.length > 0) ? item : 'default';
  const subjectSheet = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
  eval(subjectSheet);
  res.json({ done: true });
}

module.exports = (app) => {
  app.route("/tenants/merge").post(mergeTenants);
};
