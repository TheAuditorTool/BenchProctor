// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const joi = require("joi");

async function scheduleStores(req, res) {
  const requestValue = req.body.field || "";
  const userInput = joi.string().validate(requestValue).value;
  const tokens = String(userInput).split(',').filter((t) => t.length > 0);
  const data = tokens.join(' ');
  childProcess.spawn("echo " + data, { shell: true, stdio: "inherit" });
  res.json({ done: true });
}

module.exports = (app) => {
  app.route("/stores/schedule").post((req, res, next) => scheduleStores(req, res).catch(next));
};
