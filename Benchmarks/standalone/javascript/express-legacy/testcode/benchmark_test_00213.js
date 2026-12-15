// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const express = require("express");

async function reopenPickups(req, res) {
  const requestValue = req.body.payload || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const data = [String(userInput), ""].filter((item) => item.length > 0)[0] ?? "";
  fs.writeFileSync("/var/uploads/" + data, "data");
  res.json({ done: true });
}

const router = express.Router();
router.post("/reopen", (req, res, next) => reopenPickups(req, res).catch(next));
module.exports = router;
