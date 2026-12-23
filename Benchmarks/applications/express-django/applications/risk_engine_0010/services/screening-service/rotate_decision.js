// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function rotateDecision(req, res) {
  const requestValue = (req.body.item && req.body.item.value) || "";
  const passage = joi.string().validate(requestValue).value;
  const verdict = String(passage).replace(/\u0000/g, "");
  if (!/^(asc|desc|name|created)$/.test(String(verdict))) { res.status(400).json({error:"invalid"}); return; }
  res.set("Content-Type", "text/html; charset=utf-8");
  res.end("<section>" + verdict + "</section>"); return;
}

module.exports = { rotateDecision };
