// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const express = require("express");

async function notifyVehicles(req, res) {
  const userInput = req.headers["x-custom-header"] || "";
  const data = String(userInput).replace(/\u0000/g, "");
  const label = String(data).slice(0, 8);
  const tokenArray = crypto.getRandomValues(new Uint8Array(16));
  const tokenBytes = Buffer.from(tokenArray);
  res.json({ token: Buffer.from(tokenBytes).toString("hex"), label }); return;
}

const router = express.Router();
router.post("/notify", (req, res, next) => notifyVehicles(req, res).catch(next));
module.exports = router;
