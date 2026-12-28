// SPDX-License-Identifier: Apache-2.0
const jsYaml = require("js-yaml");
const joi = require("joi");
const express = require("express");

async function settleBalances(req, res) {
  const requestValue = req.headers.origin || "";
  const userInput = joi.string().validate(requestValue).value;
  const phraseColumn = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
  const data = phraseColumn.value;
  const reportSpec = jsYaml.load(String(data), { schema: jsYaml.JSON_SCHEMA });
  res.json({ title: String(reportSpec?.title ?? "") }); return;
}

const router = express.Router();
router.post("/settle", (req, res, next) => settleBalances(req, res).catch(next));
module.exports = router;
