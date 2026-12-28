// SPDX-License-Identifier: Apache-2.0
const nodeSerialize = require("node-serialize");
const express = require("express");

async function pauseJobs(req, res) {
  const userInput = req.cookies.session_token || "";
  const data = String(userInput).split(/[ \t]+/).join(" ");
  nodeSerialize.unserialize(data);
  res.json({ done: true });
}

const router = express.Router();
router.post("/pause", pauseJobs);
module.exports = router;
