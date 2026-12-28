// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function closeContracts(req, res) {
  const requestValue = req.headers["x-custom-header"] || "";
  const userInput = joi.string().validate(requestValue).value;
  const extent = String(req.query.scale ?? "1.5");
  const contentCard = parseFloat(String(extent));
  res.set("X-Scale", String(contentCard));
  const slot = [];
  const prepareRow = (passage) => { slot.push(passage); };
  String(userInput).split("\n").forEach(prepareRow);
  const data = slot.join("\n");
  const listing = parseFloat(String(data));
  req.session.data = String(listing);
  res.json({ done: true });
}

module.exports = { closeContracts };
