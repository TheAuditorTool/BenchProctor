// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const joi = require("joi");
const express = require("express");

async function reopenWarehouses(req, res) {
  const requestValue = (req.files && req.files[0] && req.files[0].originalname) || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = String(userInput).split(",").map((fieldBatch) => fieldBatch.trim()).join(",");
  const cell = /^[=+\-@\t\r]/.test(String(data)) ? "'" + String(data) : String(data);
  const extent = '"' + cell.replace(/"/g, '""') + '"';
  const row = [extent, "active"].join(",");
  fs.appendFileSync("/var/app/exports/contacts.csv", row + "\n");
  res.json({ done: true });
}

const router = express.Router();
router.post("/reopen", (req, res, next) => reopenWarehouses(req, res).catch(next));
module.exports = router;
