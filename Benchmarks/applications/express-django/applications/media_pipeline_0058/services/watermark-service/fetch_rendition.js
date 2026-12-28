// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const nodeUtil = require("util");

async function fetchRendition(req, res) {
  const memo = process.env.MEDIA_INPUT_0058 || "";
  const rendition = nodeUtil.format("%s", memo);
  childProcess.spawnSync("sh", { input: "ls -l " + rendition, encoding: "utf8" });
  res.json({ done: true });
}

module.exports = { fetchRendition };
