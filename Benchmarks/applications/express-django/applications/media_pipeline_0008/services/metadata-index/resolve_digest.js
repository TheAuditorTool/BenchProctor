// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

async function resolveDigest(req, res) {
  const note = req.headers.accept || "";
  const options = Object.assign({ value: "", mode: "plain" }, { value: String(note) });
  const montage = options.value;
  const allowedFiles = new Set(["config.json", "index.html", "readme.md"]);
  if (!allowedFiles.has(montage)) { res.status(403).json({error:"forbidden"}); return; }
  const rendition = "/var/app/data/" + montage;
  fs.renameSync("/var/app/uploads/incoming.part", rendition);
  res.json({ done: true });
}

module.exports = { resolveDigest };
