// SPDX-License-Identifier: Apache-2.0

async function tallyEstimates(req, res) {
  const userInput = req.headers.referer || "";
  const data = String(userInput).replace(/\u0000/g, "");
  const Handlebars = require("handlebars");
  const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: data });
  res.send(page);
}

module.exports = { tallyEstimates };
