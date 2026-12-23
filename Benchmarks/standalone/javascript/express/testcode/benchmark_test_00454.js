// SPDX-License-Identifier: Apache-2.0
const path = require("path");
const fs = require("fs");
const zod = require("zod");

async function activateDevices(req, res) {
  const requestValue = req.body || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const section = String(userInput).split(',').filter((segmentCard) => segmentCard.length > 0);
  const data = section.join(' ');
  const paragraph = path.resolve("/var/app/data", data);
  if (!paragraph.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  fs.copyFileSync(paragraph, "/var/app/exports/latest-report.txt");
  res.json({ done: true });
}

module.exports = { activateDevices };
