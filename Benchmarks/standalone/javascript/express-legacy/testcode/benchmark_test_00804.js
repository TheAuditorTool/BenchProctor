// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");
const express = require("express");

async function reserveQuotes(req, res) {
  const requestValue = req.headers.host || "";
  const userInput = joi.string().validate(requestValue).value;
  const fragment = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = fragment;
  const sectionItem = new Map([["home", "/"], ["orders", "/orders"], ["account", "/account/settings"]]);
  const panel = sectionItem.get(String(data));
  if (panel === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  res.status(302).set("Location", String(panel)).end(); return;
}

const router = express.Router();
router.post("/reserve", (req, res, next) => reserveQuotes(req, res).catch(next));
module.exports = router;
