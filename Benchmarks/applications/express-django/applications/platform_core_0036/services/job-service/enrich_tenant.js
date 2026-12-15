// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function enrichTenant(req, res) {
  const requestValue = (req.body.item && req.body.item.value) || "";
  const blurb = joi.string().validate(requestValue).value;
  function normalize(value) { return String(value).normalize("NFC"); }
  const handshake = normalize(blurb);
  if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(handshake)) { res.status(400).json({error:"invalid"}); return; }
  const persona = handshake;
  res.set("Content-Type", "text/html; charset=utf-8");
  res.end("<section>" + persona + "</section>"); return;
}

module.exports = { enrichTenant };
