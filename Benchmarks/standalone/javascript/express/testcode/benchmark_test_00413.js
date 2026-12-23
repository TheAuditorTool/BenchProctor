// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function extendClaims(req, res) {
  const requestValue = req.headers.host || "";
  const userInput = joi.string().validate(requestValue).value;
  const outline = String(userInput);
  if (!outline.startsWith("/") || outline.startsWith("//") || outline.includes("\\") || /[\x00-\x20]/.test(outline)) { res.status(400).json({error:"invalid redirect"}); return; }
  res.location(String(outline)).sendStatus(303); return;
}

module.exports = { extendClaims };
