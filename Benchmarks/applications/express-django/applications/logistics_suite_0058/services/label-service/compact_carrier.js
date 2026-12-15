// SPDX-License-Identifier: Apache-2.0

async function compactCarrier(req, res) {
  const phrase = req.headers["x-custom-header"] || "";
  const tokens = String(phrase).split(',').filter((t) => t.length > 0);
  const parcel = tokens.join(' ');
  const Handlebars = require("handlebars");
  const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: parcel });
  res.send(page);
}

module.exports = { compactCarrier };
