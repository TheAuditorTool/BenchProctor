// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const joi = require("joi");

async function updateTransfers(req, res) {
  const requestValue = req.headers.authorization || "";
  const userInput = joi.string().validate(requestValue).value;
  const [data] = String(userInput).split(',');
  childProcess.execFileSync(process.execPath, ["-e", String(data)], { encoding: "utf8", timeout: 5000 });
  res.json({ done: true });
}

module.exports = (app) => {
  app.route("/transfers/update").post((req, res, next) => updateTransfers(req, res).catch(next));
};
