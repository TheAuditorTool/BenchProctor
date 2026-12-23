// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

async function mergeTenants(req, res) {
  const requestValue = req.query.id || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const slot = userInput;
  const data = (slot && slot.length > 0) ? slot : 'default';
  fs.appendFileSync("/var/log/app/audit.log", "user action: " + String(data) + "\n");
  res.json({ done: true });
}

module.exports = (app) => {
  app.route("/tenants/merge").post((req, res, next) => mergeTenants(req, res).catch(next));
};
