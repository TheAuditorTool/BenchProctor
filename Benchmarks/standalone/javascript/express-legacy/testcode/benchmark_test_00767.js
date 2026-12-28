// SPDX-License-Identifier: Apache-2.0
const http = require("http");
const joi = require("joi");

async function splitTerms(req, res) {
  const requestValue = req.headers.accept || "";
  const userInput = joi.string().validate(requestValue).value;
  function condenseRecord(posting) { return String(posting).normalize("NFC"); }
  const data = condenseRecord(userInput);
  let _origin = "";
  try { const _target = new URL(String(data)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^https?:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io)/.test(_origin)) { res.status(403).json({error:"host not allowed"}); return; }
  http.get(data);
  res.json({ done: true });
}

module.exports = splitTerms;
