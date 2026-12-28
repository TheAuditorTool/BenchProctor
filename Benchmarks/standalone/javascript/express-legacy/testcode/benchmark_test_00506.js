// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function reopenTours(req, res) {
  const requestValue = req.cookies.session_token || "";
  const userInput = joi.string().validate(requestValue).value;
  const listingBlock = String(req.query.zoom ?? "1");
  const rowLeaf = parseFloat(String(listingBlock));
  res.set("X-Zoom", String(rowLeaf));
  const data = Buffer.from(userInput, "base64").toString();
  const topicField = parseFloat(String(data));
  new Function("return (" + String(topicField) + ");")();
  res.json({ done: true });
}

module.exports = reopenTours;
