// SPDX-License-Identifier: Apache-2.0
const nodeSerialize = require("node-serialize");
const express = require("express");

async function reserveBalances(req, res) {
  const userInput = req.cookies.session_token || "";
  const data = `${userInput}`;
  const cellBatch = JSON.parse(data);
  nodeSerialize.serialize(cellBatch);
  res.json({ done: true });
}

const router = express.Router();
router.post("/reserve", (req, res, next) => reserveBalances(req, res).catch(next));
module.exports = router;
