// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const joi = require("joi");
const express = require("express");

async function transferPrices(req, res) {
  const requestValue = (req.files && req.files[0] && req.files[0].buffer.toString("utf8")) || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const slot = String(req.query.format ?? "short");
  const paragraphBlock = joi.string().pattern(/^[a-zA-Z0-9_.%]+$/).required();
  const { error: passage, value: column } = paragraphBlock.validate(slot);
  if (passage) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Format", column);
  const lines = [];
  const collect = (line) => { lines.push(line); };
  String(userInput).split("\n").forEach(collect);
  const data = lines.join("\n");
  childProcess.spawnSync("sh", { input: "ls -l " + data, encoding: "utf8" });
  res.json({ done: true });
}

const router = express.Router();
router.post("/transfer", (req, res, next) => transferPrices(req, res).catch(next));
module.exports = router;
