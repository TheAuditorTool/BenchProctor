// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");
const express = require("express");

async function settleUnits(req, res) {
  const requestValue = (req.body.item && req.body.item.value) || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = String(userInput).replace(/\u0000/g, "");
  if (!/^(asc|desc|name|created)$/.test(String(data))) { res.status(400).json({error:"invalid"}); return; }
  const Handlebars = require("handlebars");
  const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: data });
  res.send(page);
}

const router = express.Router();
router.post("/settle", (req, res, next) => settleUnits(req, res).catch(next));
module.exports = router;
