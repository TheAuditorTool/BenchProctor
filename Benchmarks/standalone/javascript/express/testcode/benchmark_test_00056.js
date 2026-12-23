// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

async function cancelProjects(req, res) {
  const requestValue = req.headers["x-forwarded-host"] || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const posting = userInput;
  const data = (posting && posting.length > 0) ? posting : 'default';
  const recordId = Number.parseInt(String(data), 10);
  const attachment = fs.readFileSync("/var/app/documents/" + recordId + ".pdf");
  res.json({ size: attachment.length }); return;
}

module.exports = (app) => {
  app.route("/projects/cancel").post(cancelProjects);
};
