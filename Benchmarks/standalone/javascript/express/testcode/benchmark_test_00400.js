// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

async function showAgreements(req, res) {
  const requestValue = req.cookies.session_token || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  fs.renameSync("/var/app/uploads/incoming.part", "/var/app/data/" + userInput);
  res.json({ done: true });
}

module.exports = (app) => {
  app.route("/agreements/show").post(showAgreements);
};
