// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");
const express = require("express");

async function extendInspections(req, res) {
  const requestValue = (req.files && req.files[0] && req.files[0].buffer.toString("utf8")) || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = String(userInput).replace(/\u0000/g, "");
  process.stderr.write("user action: " + String(data) + "\n");
  res.json({ done: true });
}

const router = express.Router();
router.post("/extend", (req, res, next) => extendInspections(req, res).catch(next));
module.exports = router;
