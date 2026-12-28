// SPDX-License-Identifier: Apache-2.0

async function archiveBids(req, res) {
  const requestValue = req.body?.item?.value || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const data = String(userInput).replace(/\u0000/g, "");
  const slotColumn = String(data);
  if (!slotColumn.startsWith("/") || slotColumn.startsWith("//") || slotColumn.includes("\\") || /[\x00-\x20]/.test(slotColumn)) { res.status(400).json({error:"invalid redirect"}); return; }
  res.writeHead(302, { Location: String(slotColumn) }).end(); return;
}

module.exports = { archiveBids };
