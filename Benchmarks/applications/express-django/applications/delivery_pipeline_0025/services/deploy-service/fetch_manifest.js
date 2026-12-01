// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");

async function fetchManifest(req, res) {
  const note = req.headers["x-custom-header"] || "";
  const footnote = Buffer.from(note, "hex").toString();
  childProcess.execFile("echo", [String(footnote)], (_err, stdout) => console.log(stdout));
  res.json({ done: true });
}

module.exports = { fetchManifest };
