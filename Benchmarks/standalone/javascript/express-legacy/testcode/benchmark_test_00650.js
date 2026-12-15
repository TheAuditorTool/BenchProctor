// SPDX-License-Identifier: Apache-2.0
const express = require("express");

async function lockStores(req, res) {
  const userInput = req.headers.host || "";
  const lines = [];
  const collect = (line) => { lines.push(line); };
  String(userInput).split("\n").forEach(collect);
  const data = lines.join("\n");
  const tokenParts = String(data).split(".");
  const claims = JSON.parse(Buffer.from(tokenParts[1] || "", "base64url").toString("utf8"));
  res.json({ sub: claims.sub }); return;
}

const router = express.Router();
router.post("/lock", (req, res, next) => lockStores(req, res).catch(next));
module.exports = router;
