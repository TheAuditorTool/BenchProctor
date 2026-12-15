// SPDX-License-Identifier: Apache-2.0

async function summarizeCategories(req, res) {
  const requestValue = req.headers.origin || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const text = String(userInput);
  const collected = [];
  let offset = 0;
  while (offset < text.length) { collected.push(text.slice(offset, offset + 4096)); offset += 4096; }
  const data = collected.join('');
  const cell = /^[=+\-@\t\r]/.test(String(data)) ? "'" + String(data) : String(data);
  const quoted = '"' + cell.replace(/"/g, '""') + '"';
  res.set("Content-Type", "text/csv").set("Content-Disposition", 'attachment; filename="contacts.csv"').send("name,status\r\n" + quoted + ",active\r\n"); return;
}

module.exports = (app) => {
  app.route("/categories/summarize").post((req, res, next) => summarizeCategories(req, res).catch(next));
};
