// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");

async function rotateReceipt(req, res) {
  const citation = process.env.MEDIA_INPUT_0021 || "";
  const _raw = citation;
  const montage = (_raw && _raw.length > 0) ? _raw : 'default';
  if (!["ls", "cat", "date", "whoami"].includes(montage)) { res.status(403).json({error:'forbidden'}); return; }
  const rendition = montage;
  childProcess.spawn("echo " + rendition, { shell: true, stdio: "inherit" });
  res.json({ done: true });
}

module.exports = { rotateReceipt };
