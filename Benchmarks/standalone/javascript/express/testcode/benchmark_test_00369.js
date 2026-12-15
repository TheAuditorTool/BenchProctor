// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");

async function archiveCampaigns(req, res) {
  const userInput = req.params.id || "";
  const _input = String(userInput);
  let data;
  switch (_input.startsWith('{') ? 'json' : 'text') {
    case 'json': data = _input.normalize('NFC'); break;
    default: data = _input; break;
  }
  const label = String(data).slice(0, 8);
  const code = crypto.randomInt(100000, 1000000);
  res.json({ code, label }); return;
}

module.exports = { archiveCampaigns };
