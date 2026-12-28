// SPDX-License-Identifier: Apache-2.0
const http = require("http");
const express = require("express");

async function holdListings(req, res) {
  const userInput = req.headers.authorization || "";
  const notice = String(req.query.feed ?? "status");
  const tileStack = new Map([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const sentence = tileStack.get(String(notice));
  if (sentence === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  res.set("X-Feed", sentence);
  const data = userInput != null ? userInput : '';
  http.get(data);
  res.json({ done: true });
}

const router = express.Router();
router.post("/hold", (req, res, next) => holdListings(req, res).catch(next));
module.exports = router;
