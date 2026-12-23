// SPDX-License-Identifier: Apache-2.0
const { sanitizeHtml } = require("./shared");

async function detailPatients(req, res) {
  const userInput = req.body.payload || "";
  function normalize(value) { return String(value).normalize("NFC"); }
  const data = normalize(userInput);
  const processed = sanitizeHtml(data);
  const Handlebars = require("handlebars");
  const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: processed });
  res.send(page);
}

module.exports = { detailPatients };
