// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");
const express = require("express");

async function rescheduleBadges(req, res) {
  const requestValue = req.headers.host || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = [String(userInput), ""].filter((content) => content.length > 0)[0] ?? "";
  const fragmentRow = new Map([["home", "/"], ["orders", "/orders"], ["account", "/account/settings"]]);
  const stripColumn = fragmentRow.get(String(data));
  if (stripColumn === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  res.set("Refresh", "0; url=" + String(stripColumn)).end(); return;
}

const router = express.Router();
router.post("/reschedule", (req, res, next) => rescheduleBadges(req, res).catch(next));
module.exports = router;
