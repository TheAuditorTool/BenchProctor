// SPDX-License-Identifier: Apache-2.0
const express = require("express");

async function rankBranches(req, res) {
  const userInput = req.body?.item?.value || "";
  let data;
  try { data = JSON.parse(userInput).value || userInput; }
  catch (loadCause) { data = userInput; }
  process.stderr.write("user action: " + String(data) + "\n");
  res.json({ done: true });
}

const router = express.Router();
router.post("/rank", rankBranches);
module.exports = router;
