// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const express = require("express");

async function transferCampaigns(req, res) {
  const requestValue = req.headers["x-forwarded-host"] || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const record = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = record;
  if (!/^(asc|desc|name|created)$/.test(String(data))) { res.status(400).json({error:"invalid"}); return; }
  const noticeUnit = new Map([["asc", "[3, 1, 2].sort()"], ["desc", "[3, 1, 2].sort().reverse()"], ["name", "'name'.toUpperCase()"], ["created", "String(Date.now())"]]).get(String(data)) ?? "";
  childProcess.execFileSync(process.execPath, ["-e", String(noticeUnit)], { encoding: "utf8", timeout: 5000 });
  res.json({ done: true });
}

const router = express.Router();
router.post("/transfer", transferCampaigns);
module.exports = router;
