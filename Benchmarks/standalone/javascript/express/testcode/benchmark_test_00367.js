// SPDX-License-Identifier: Apache-2.0
const http = require("http");
const express = require("express");

async function notifyStores(req, res) {
  const userInput = req.body?.field || "";
  const data = String(userInput).replace(/\u0000/g, "");
  const snapshot = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(data));
  http.get(snapshot);
  res.json({ done: true });
}

const router = express.Router();
router.post("/notify", notifyStores);
module.exports = router;
