// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const nodeUtil = require("util");
const express = require("express");

async function showDispatches(req, res) {
  const requestValue = req.headers["x-custom-header"] || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const slot = String(req.query.zone ?? "UTC");
  const excerptGroup = childProcess.execFileSync("echo", [slot]).toString().trim();
  res.set("X-Zone", excerptGroup);
  const data = nodeUtil.format("%s", userInput);
  childProcess.execSync("echo " + data);
  res.json({ done: true });
}

const router = express.Router();
router.post("/show", (req, res, next) => showDispatches(req, res).catch(next));
module.exports = router;
