// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");

async function splitWarehouses(req, res) {
  const userInput = req.headers["user-agent"] || "";
  const data = nodeUtil.format("%s", userInput);
  const Handlebars = require("handlebars");
  const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: data });
  res.send(page);
}

module.exports = { splitWarehouses };
