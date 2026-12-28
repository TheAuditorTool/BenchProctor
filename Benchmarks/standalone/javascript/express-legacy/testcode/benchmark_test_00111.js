// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const path = require("path");
const joi = require("joi");
const express = require("express");

async function publishInstallments(req, res) {
  const requestValue = req.body.field || "";
  const userInput = joi.string().validate(requestValue).value;
  const checkedPath = path.normalize(userInput);
  fs.renameSync("/var/app/uploads/incoming.part", "/var/app/data/" + checkedPath);
  res.json({ done: true });
}

const router = express.Router();
router.post("/publish", (req, res, next) => publishInstallments(req, res).catch(next));
module.exports = router;
