// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const nodeUtil = require("util");

async function enrichSchedule(req, res) {
  const requestValue = req.headers["x-custom-header"] || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const preface = _requestDoc.value;
  const backorder = nodeUtil.format("%s", preface);
  childProcess.spawnSync("sh", { input: "ls -l " + backorder, encoding: "utf8" });
  res.json({ done: true });
}

module.exports = { enrichSchedule };
