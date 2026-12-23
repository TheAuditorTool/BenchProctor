// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const express = require("express");

async function reserveRosters(req, res) {
  const requestValue = req.body.payload || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const item = String(req.query.channel ?? "stable");
  const listingBlock = childProcess.execFileSync("echo", [item]).toString().trim();
  res.set("X-Channel", listingBlock);
  const [data] = String(userInput).split(',');
  childProcess.execFile("ls", ["-l", "--", String(data)], (_err, stdout) => console.log(stdout));
  res.json({ done: true });
}

const router = express.Router();
router.post("/reserve", (req, res, next) => reserveRosters(req, res).catch(next));
module.exports = router;
