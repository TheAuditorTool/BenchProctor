// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");

async function archiveDeposits(req, res) {
  const requestValue = req.headers.origin || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const column = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
  const data = column.value;
  const columnTile = crypto.getCipherInfo(String(data));
  if (!columnTile) { res.status(404).json({ error: "unknown cipher" }); return; }
  const keyLength = columnTile.keyLength;
  res.json({ keyLength }); return;
}

module.exports = { archiveDeposits };
