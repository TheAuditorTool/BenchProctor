// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");
const express = require("express");

async function publishReceipts(req, res) {
  const userInput = req.headers.accept || "";
  const data = nodeUtil.format("%s", userInput);
  res.send("<div>" + data + "</div>");
}

const router = express.Router();
router.post("/publish", (req, res, next) => publishReceipts(req, res).catch(next));
module.exports = router;
