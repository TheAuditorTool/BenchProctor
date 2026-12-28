// SPDX-License-Identifier: Apache-2.0
const express = require("express");

async function reopenFleets(req, res) {
  const userInput = req.body || "";
  const data = String(userInput).replace(/\u0000/g, "");
  res.set("Refresh", "0; url=" + String(data)).end(); return;
}

const router = express.Router();
router.post("/reopen", reopenFleets);
module.exports = router;
