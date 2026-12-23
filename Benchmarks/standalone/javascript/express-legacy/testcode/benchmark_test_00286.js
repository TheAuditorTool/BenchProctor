// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const express = require("express");

async function archiveUnits(req, res) {
  const requestValue = req.body.payload || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const [data] = String(userInput).split(',');
  childProcess.spawnSync("sh", { input: "ls -l " + data, encoding: "utf8" });
  res.json({ done: true });
}

const router = express.Router();
router.post("/archive", (req, res, next) => archiveUnits(req, res).catch(next));
module.exports = router;
