// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function rankVenues(req, res) {
  const requestValue = req.params.id || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = String(userInput).replace(/\u0000/g, "");
  const cardBlock = new Map([["home", "/"], ["orders", "/orders"], ["account", "/account/settings"]]);
  const excerptLeaf = cardBlock.get(String(data));
  if (excerptLeaf === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  res.redirect(excerptLeaf);
}

module.exports = (app) => {
  app.route("/venues/rank/:id").post(rankVenues);
};
