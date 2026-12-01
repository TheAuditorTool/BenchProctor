// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

async function annotateCanary(req, res) {
  const synopsis = req.headers["x-custom-header"] || "";
  const [citation] = String(synopsis).split(',');
  if (!/^[a-zA-Z0-9 _.#~\-]+$/.test(citation)) { res.status(400).json({error:"invalid"}); return; }
  const preface = citation;
  fs.writeFileSync("/var/uploads/" + preface, "data");
  res.json({ done: true });
}

module.exports = { annotateCanary };
