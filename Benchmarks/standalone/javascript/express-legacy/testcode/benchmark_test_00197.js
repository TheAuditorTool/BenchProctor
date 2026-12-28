// SPDX-License-Identifier: Apache-2.0
const express = require("express");

async function detailRatings(req, res) {
  const userInput = req.headers["user-agent"] || "";
  const parts = [];
  for (const token of String(userInput).split(',')) { if (token !== '') { parts.push(token); } }
  const data = parts.join(',');
  const processed = data.replace("<", "&lt;").replace(">", "&gt;");
  res.send('<input type="text" name="q" value="' + processed + '">');
}

const router = express.Router();
router.post("/detail", (req, res, next) => detailRatings(req, res).catch(next));
module.exports = router;
