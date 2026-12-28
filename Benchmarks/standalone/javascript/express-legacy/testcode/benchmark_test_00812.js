// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const nodeUtil = require("util");
const express = require("express");

async function pauseDeposits(req, res) {
  const userInput = req.headers.accept || "";
  const data = nodeUtil.format("%s", userInput);
  fs.writeFileSync("/var/uploads/" + data, "data");
  res.json({ done: true });
}

const router = express.Router();
router.post("/pause", (req, res, next) => pauseDeposits(req, res).catch(next));
module.exports = router;
