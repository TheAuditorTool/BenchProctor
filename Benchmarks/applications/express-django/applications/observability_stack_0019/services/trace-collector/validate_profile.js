// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

async function validateProfile(req, res) {
  const requestValue = req.cookies.session_token || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const heading = _requestDoc.value;
  const cohort = /^([\s\S]*)$/.exec(String(heading))[1];
  const fileContent = fs.readFileSync("/var/app/data/" + cohort, "utf8");
  res.send(fileContent);
}

module.exports = { validateProfile };
