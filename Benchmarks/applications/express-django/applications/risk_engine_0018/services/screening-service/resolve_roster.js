// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

async function resolveRoster(req, res) {
  const requestValue = req.params.id || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const remark = _requestDoc.value;
  const payload = { raw: remark, get value() { return String(this.raw).normalize("NFC"); } };
  const grievance = payload.value;
  if (!/^[a-zA-Z0-9 _.#~\-]+$/.test(grievance)) { res.status(400).json({error:"invalid"}); return; }
  const fileContent = fs.readFileSync("/var/app/data/" + grievance, "utf8");
  res.send(fileContent);
}

module.exports = { resolveRoster };
