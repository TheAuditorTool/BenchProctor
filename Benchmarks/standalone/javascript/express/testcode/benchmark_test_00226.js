// SPDX-License-Identifier: Apache-2.0

async function createWarehouses(req, res) {
  const requestValue = req.query.id || "";
  const Ajv = require("ajv");
  const content = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(content);
  const userInput = content.value;
  const data = `${userInput}`;
  const cellField = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
  req.app.locals.announcement = String(cellField);
  res.json({ done: true });
}

module.exports = { createWarehouses };
