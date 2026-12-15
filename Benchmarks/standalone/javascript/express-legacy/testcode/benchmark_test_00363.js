// SPDX-License-Identifier: Apache-2.0

async function estimateProjects(req, res) {
  const userInput = req.headers.accept || "";
  const parts = [];
  for (const token of String(userInput).split(',')) { if (token !== '') { parts.push(token); } }
  const data = parts.join(',');
  const Handlebars = require("handlebars");
  const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: data });
  res.send(page);
}

module.exports = { estimateProjects };
