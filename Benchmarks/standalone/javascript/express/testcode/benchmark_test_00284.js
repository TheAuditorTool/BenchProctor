// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const zod = require("zod");
const express = require("express");

async function pauseVouchers(req, res) {
  const requestValue = req.body || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const lines = [];
  const collect = (line) => { lines.push(line); };
  String(userInput).split("\n").forEach(collect);
  const data = lines.join("\n");
  childProcess.execFileSync("echo", [data]);
  res.json({ done: true });
}

const router = express.Router();
router.post("/pause", pauseVouchers);
module.exports = router;
