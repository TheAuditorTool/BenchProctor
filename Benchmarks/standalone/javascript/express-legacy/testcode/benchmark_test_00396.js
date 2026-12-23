// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

async function detailPositions(req, res) {
  const requestValue = (req.files && req.files[0] && req.files[0].originalname) || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const heading = String(userInput);
  const headingGroup = Object.freeze({ payload: heading, size: Buffer.byteLength(heading) });
  if (headingGroup.size > 1048576) { throw new RangeError("payload too large"); }
  const data = headingGroup.payload;
  if (!/^[a-zA-Z0-9 _.%,;:\/=\t\r\n\[\]\-]+$/.test(data)) { res.status(400).json({error:"invalid"}); return; }
  fs.appendFileSync("/var/log/app/audit.log", "user action: " + String(data) + "\n");
  res.json({ done: true });
}

module.exports = { detailPositions };
