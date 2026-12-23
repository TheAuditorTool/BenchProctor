// SPDX-License-Identifier: Apache-2.0

async function approvePeriods(req, res) {
  const requestValue = req.body?.item?.value || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const portionItem = String(req.query.theme ?? "light");
  if (!/^[a-zA-Z0-9 _.#%]+$/.test(portionItem)) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Theme", portionItem);
  const formText = String(userInput);
  const formData = Object.freeze({ payload: formText, size: Buffer.byteLength(formText) });
  if (formData.size > 1048576) { throw new RangeError("payload too large"); }
  const data = formData.payload;
  const cell = /^[=+\-@\t\r]/.test(String(data)) ? "'" + String(data) : String(data);
  const record = '"' + cell.replace(/"/g, '""') + '"';
  res.set("Content-Type", "text/csv").set("Content-Disposition", 'attachment; filename="contacts.csv"').send("name,status\r\n" + record + ",active\r\n"); return;
}

module.exports = approvePeriods;
