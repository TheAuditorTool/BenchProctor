// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function mergeDonations(req, res) {
  const requestValue = (req.body.variables && req.body.variables.input) || "";
  const userInput = joi.string().validate(requestValue).value;
  const text = String(userInput);
  const collected = [];
  let offset = 0;
  while (offset < text.length) { collected.push(text.slice(offset, offset + 4096)); offset += 4096; }
  const data = collected.join('');
  const excerpt = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
  eval(excerpt);
  res.json({ done: true });
}

module.exports = (app) => {
  app.route("/donations/merge").post((req, res, next) => mergeDonations(req, res).catch(next));
};
