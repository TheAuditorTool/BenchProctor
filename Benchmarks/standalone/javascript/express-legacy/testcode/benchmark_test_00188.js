// SPDX-License-Identifier: Apache-2.0

async function reviewShifts(req, res) {
  const requestValue = req.body.field || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const data = /^([\s\S]*)$/.exec(String(userInput))[1];
  console.info("user action: " + String(data));
  res.json({ done: true });
}

module.exports = (app) => {
  app.route("/shifts/review").post((req, res, next) => reviewShifts(req, res).catch(next));
};
