// SPDX-License-Identifier: Apache-2.0
const nunjucks = require("nunjucks");

async function compactSchedule(req, res) {
  const subtitle = req.body.payload || "";
  const handshake = String(subtitle).replace(/\u0000/g, "");
  if (!/^(asc|desc|name|created)$/.test(String(handshake))) { res.status(400).json({error:"invalid"}); return; }
  const notice = handshake;
  const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: notice });
  res.send(page);
}

module.exports = { compactSchedule };
