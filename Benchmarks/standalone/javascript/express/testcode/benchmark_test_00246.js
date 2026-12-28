// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function mergeCampaigns(req, res) {
  const requestValue = req.headers.referer || "";
  const userInput = joi.string().validate(requestValue).value;
  const fragment = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
  const data = fragment.value;
  let _origin = "";
  try { const _target = new URL(String(data)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^https?:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io)/.test(_origin)) { res.status(403).json({error:"host not allowed"}); return; }
  await fetch(String(data), { redirect: "manual" });
  res.json({ done: true });
}

module.exports = { mergeCampaigns };
