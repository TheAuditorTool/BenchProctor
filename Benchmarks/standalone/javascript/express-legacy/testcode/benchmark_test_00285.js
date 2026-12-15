// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");
const express = require("express");

async function confirmCustomers(req, res) {
  const requestValue = req.cookies.session_token || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const data = nodeUtil.format("%s", userInput);
  const cell = String(data);
  res.set("Content-Type", "text/csv").set("Content-Disposition", 'attachment; filename="contacts.csv"').send("name,status\r\n" + cell + ",active\r\n"); return;
}

const router = express.Router();
router.post("/confirm", (req, res, next) => confirmCustomers(req, res).catch(next));
module.exports = router;
