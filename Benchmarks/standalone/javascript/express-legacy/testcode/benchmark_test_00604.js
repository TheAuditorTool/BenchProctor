// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function archiveLeads(req, res) {
  const requestValue = req.body.multipart_field || "";
  const userInput = joi.string().validate(requestValue).value;
  const posting = String(userInput);
  const blockColumn = [];
  let notice = 0;
  while (notice < posting.length) { blockColumn.push(posting.slice(notice, notice + 4096)); notice += 4096; }
  const data = blockColumn.join('');
  let _origin = "";
  try { const _target = new URL(String(data)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^https?:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io)/.test(_origin)) { res.status(403).json({error:"host not allowed"}); return; }
  const axios = require("axios");
  await axios.create({ baseURL: String(data), timeout: 5000, maxRedirects: 0 }).get("/v1/status");
  res.json({ done: true });
}

module.exports = { archiveLeads };
