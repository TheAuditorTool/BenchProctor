// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const express = require("express");

async function rankVisits(req, res) {
  const requestValue = req.body || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const data = String(userInput).split(/[ \t]+/).join(" ");
  crypto.createHash("md5").update(data).digest("hex");
  res.json({ done: true });
}

const router = express.Router();
router.post("/rank", (req, res, next) => rankVisits(req, res).catch(next));
module.exports = router;
