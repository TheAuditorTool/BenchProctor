// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");
const express = require("express");

async function finalizeRentals(req, res) {
  const requestValue = req.params.id || "";
  const userInput = joi.string().validate(requestValue).value;
  const quote = String(req.query.back ?? "/");
  const detailLot = String(quote);
  if (!detailLot.startsWith("/") || detailLot.startsWith("//") || detailLot.includes("\\") || /[\x00-\x20]/.test(detailLot)) { res.status(400).json({error:"invalid redirect"}); return; }
  res.set("X-Back", detailLot);
  const data = String(userInput).replace(/\u0000/g, "");
  res.redirect(data);
}

const router = express.Router();
router.post("/finalize/:id", (req, res, next) => finalizeRentals(req, res).catch(next));
module.exports = router;
