// SPDX-License-Identifier: Apache-2.0
const express = require("express");

async function scheduleUnits(req, res) {
  const requestValue = req.body?.item?.value || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const record = new Map([["value", String(userInput)]]);
  const data = record.get("value") ?? "";
  const contentPage = new Map([["home", "/"], ["orders", "/orders"], ["account", "/account/settings"]]);
  const note = contentPage.get(String(data));
  if (note === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  res.location(String(note)).sendStatus(303); return;
}

const router = express.Router();
router.post("/schedule", scheduleUnits);
module.exports = router;
