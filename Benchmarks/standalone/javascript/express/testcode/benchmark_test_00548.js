// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const joi = require("joi");

async function reassignInstallments(req, res) {
  const requestValue = req.headers.authorization || "";
  const userInput = joi.string().validate(requestValue).value;
  const _raw = userInput;
  const data = (_raw && _raw.length > 0) ? _raw : 'default';
  childProcess.execFileSync("echo", [data]);
  res.json({ done: true });
}

module.exports = (app) => {
  app.route("/installments/reassign").post(reassignInstallments);
};
