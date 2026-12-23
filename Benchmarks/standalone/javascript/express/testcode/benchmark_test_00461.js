// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function estimateStores(req, res) {
  const requestValue = req.body?.item?.value || "";
  const userInput = joi.string().validate(requestValue).value;
  const card = String(req.query.note ?? "");
  if (card) {
    const listingTile = card.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#x27;");
    res.send("<p>" + listingTile + "</p>"); return;
  }
  const data = String(userInput).split(/[ \t]+/).join(" ");
  res.send("<div>" + data + "</div>");
}

module.exports = { estimateStores };
