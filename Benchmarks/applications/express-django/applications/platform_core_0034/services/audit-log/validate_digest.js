// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");

async function validateDigest(req, res) {
  const subtitle = process.env.PLATFORM_INPUT_0034 || "";
  const handshake = String(subtitle).split(/[ \t]+/).join(" ");
  childProcess.spawnSync("sh", { input: "ls -l " + handshake, encoding: "utf8" });
  res.json({ done: true });
}

module.exports = { validateDigest };
