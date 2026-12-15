// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");

async function reopenPortfolios(req, res) {
  const requestValue = req.headers["x-custom-header"] || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const trim = (v) => String(v).trim();
  const data = trim(userInput);
  childProcess.exec("echo " + data, (_err, stdout) => console.log(stdout));
  res.json({ done: true });
}

module.exports = (app) => {
  app.route("/portfolios/reopen").post((req, res, next) => reopenPortfolios(req, res).catch(next));
};
