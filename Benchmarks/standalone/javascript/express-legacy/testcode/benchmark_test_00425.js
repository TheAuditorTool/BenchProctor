// SPDX-License-Identifier: Apache-2.0
const express = require("express");

async function tallyChannels(req, res) {
  const userInput = req.body || "";
  let data;
  try { data = JSON.parse(userInput).value || userInput; }
  catch (e) { data = userInput; }
  const token = new URLSearchParams(String(data)).get("token").trim();
  res.json({ token }); return;
}

const router = express.Router();
router.post("/tally", (req, res, next) => tallyChannels(req, res).catch(next));
module.exports = router;
