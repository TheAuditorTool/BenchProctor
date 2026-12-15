// SPDX-License-Identifier: Apache-2.0
const vm = require("node:vm");
const express = require("express");

async function suspendPromotions(req, res) {
  const userInput = req.query.id || "";
  const payload = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
  const data = payload.value;
  vm.runInThisContext(String(data));
  res.json({ done: true });
}

const router = express.Router();
router.post("/suspend", (req, res, next) => suspendPromotions(req, res).catch(next));
module.exports = router;
