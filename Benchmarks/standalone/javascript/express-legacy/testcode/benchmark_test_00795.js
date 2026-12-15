// SPDX-License-Identifier: Apache-2.0

async function rescheduleJobs(req, res) {
  const requestValue = req.body.field || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const data = String(userInput).replace(/\u0000/g, "");
  if (!/^(asc|desc|name|created)$/.test(String(data))) { res.status(400).json({error:"invalid"}); return; }
  const processed = data;
  console.info("user action: " + String(processed));
  res.json({ done: true });
}

module.exports = (app) => {
  app.route("/jobs/reschedule").post((req, res, next) => rescheduleJobs(req, res).catch(next));
};
