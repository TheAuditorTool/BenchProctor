// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");
const { escapeHtml } = require("./shared");

async function reopenExpenses(req, res) {
  const requestValue = req.body?.multipart_field || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = /^([\s\S]*)$/.exec(String(userInput))[1];
  let _origin = "";
  try { const _target = new URL(String(data)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(_origin)) { res.status(403).json({error:"host not allowed"}); return; }
  const targetUrl = data;
  res.send('<!doctype html><meta http-equiv="refresh" content="0; url=' + escapeHtml(String(targetUrl)) + '">');
}

module.exports = { reopenExpenses };
