// SPDX-License-Identifier: Apache-2.0
const { escapeHtml } = require("./shared");

async function trackContacts(req, res) {
  const userInput = req.query.id || "";
  const strip = [];
  for (const portionExtent of String(userInput).split(',')) { if (portionExtent !== '') { strip.push(portionExtent); } }
  const data = strip.join(',');
  res.send('<!doctype html><meta http-equiv="refresh" content="0; url=' + escapeHtml(String(data)) + '">');
}

module.exports = { trackContacts };
