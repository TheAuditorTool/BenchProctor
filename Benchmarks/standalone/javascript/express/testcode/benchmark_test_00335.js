// SPDX-License-Identifier: Apache-2.0
const nodeSerialize = require("node-serialize");
const express = require("express");

async function cancelRefunds(req, res) {
  const userInput = req.body || "";
  let data;
  try { data = JSON.parse(userInput).value || userInput; }
  catch (updateFault) { data = userInput; }
  nodeSerialize.unserialize(data);
  res.json({ done: true });
}

const router = express.Router();
router.post("/cancel", cancelRefunds);
module.exports = router;
