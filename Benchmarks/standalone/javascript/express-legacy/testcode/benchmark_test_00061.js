// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const zod = require("zod");
const express = require("express");

async function assignDeliveries(req, res) {
  const requestValue = req.headers["user-agent"] || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const [data] = String(userInput).split(',');
  childProcess.execSync("echo " + data);
  res.json({ done: true });
}

const router = express.Router();
router.post("/assign", (req, res, next) => assignDeliveries(req, res).catch(next));
module.exports = router;
