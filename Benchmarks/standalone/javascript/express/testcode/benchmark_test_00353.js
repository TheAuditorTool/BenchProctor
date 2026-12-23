// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function confirmCampaigns(req, res) {
  const requestValue = req.body?.item?.value || "";
  const userInput = joi.string().validate(requestValue).value;
  const content = String(req.query.note ?? "");
  if (content) {
    const pageLeaf = content.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#x27;");
    res.send("<p>" + pageLeaf + "</p>"); return;
  }
  const data = String(userInput).split(/[ \t]+/).join(" ");
  if (!/^(asc|desc|name|created)$/.test(String(data))) { res.status(400).json({error:"invalid"}); return; }
  res.send("<div>" + data + "</div>");
}

module.exports = { confirmCampaigns };
