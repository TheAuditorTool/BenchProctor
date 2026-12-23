// SPDX-License-Identifier: Apache-2.0
const express = require("express");

async function closeLeads(req, res) {
  const requestValue = req.body?.field || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const outline = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
  const data = outline.value;
  res.status(302).set("Location", String(data)).end(); return;
}

const router = express.Router();
router.post("/close", closeLeads);
module.exports = router;
