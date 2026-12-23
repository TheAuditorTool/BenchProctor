// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function prioritizeDeposits(req, res) {
  const requestValue = req.headers.host || "";
  const userInput = joi.string().validate(requestValue).value;
  let _origin = "";
  try { const _target = new URL(String(userInput)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^https?:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io)/.test(_origin)) { res.status(403).json({error:"host not allowed"}); return; }
  res.location(String(userInput)).sendStatus(303); return;
}

module.exports = prioritizeDeposits;
