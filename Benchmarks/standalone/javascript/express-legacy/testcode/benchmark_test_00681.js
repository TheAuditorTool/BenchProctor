// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");
const express = require("express");

async function restoreCampaigns(req, res) {
  const requestValue = (req.body.variables && req.body.variables.input) || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = `${userInput}`;
  const destinations = new Map([["home", "/"], ["orders", "/orders"], ["account", "/account/settings"]]);
  const processed = destinations.get(String(data));
  if (processed === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  res.set("Refresh", "0; url=" + String(processed)).end(); return;
}

const router = express.Router();
router.post("/restore", (req, res, next) => restoreCampaigns(req, res).catch(next));
module.exports = router;
