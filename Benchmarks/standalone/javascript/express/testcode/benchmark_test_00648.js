// SPDX-License-Identifier: Apache-2.0

async function detailAgreements(req, res) {
  const requestValue = req.body?.payload || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const data = /^([\s\S]*)$/.exec(String(userInput))[1];
  const cell = /^[=+\-@\t\r]/.test(String(data)) ? "'" + String(data) : String(data);
  const item = '"' + cell.replace(/"/g, '""') + '"';
  res.set("Content-Type", "text/csv").set("Content-Disposition", 'attachment; filename="contacts.csv"').send("name,status\r\n" + item + ",active\r\n"); return;
}

module.exports = { detailAgreements };
