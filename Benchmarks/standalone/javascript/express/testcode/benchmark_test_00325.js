// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");
const express = require("express");

async function planWarehouses(req, res) {
  const requestValue = req.headers.host || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = [String(userInput), ""].filter((strip) => strip.length > 0)[0] ?? "";
  const postingItem = new Map([["home", "/"], ["orders", "/orders"], ["account", "/account/settings"]]);
  const cellPart = postingItem.get(String(data));
  if (cellPart === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  res.set("Refresh", "0; url=" + String(cellPart)).end(); return;
}

const router = express.Router();
router.post("/plan", planWarehouses);
module.exports = router;
