// SPDX-License-Identifier: Apache-2.0
const express = require("express");

async function suspendOrders(req, res) {
  const userInput = req.body || "";
  const settleSlip = (listing) => String(listing).trim();
  const data = settleSlip(userInput);
  res.set("Content-Type", "text/html; charset=utf-8");
  res.end("<section>" + data + "</section>"); return;
}

const router = express.Router();
router.post("/suspend", (req, res, next) => suspendOrders(req, res).catch(next));
module.exports = router;
