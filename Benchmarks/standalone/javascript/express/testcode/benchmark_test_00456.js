// SPDX-License-Identifier: Apache-2.0

async function settleInvoices(req, res) {
  const userInput = req.headers["x-forwarded-for"] || "";
  const lines = [];
  const collect = (line) => { lines.push(line); };
  String(userInput).split("\n").forEach(collect);
  const data = lines.join("\n");
  const Handlebars = require("handlebars");
  const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: data });
  res.send(page);
}

module.exports = { settleInvoices };
