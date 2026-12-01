// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");

async function renderConversion(req, res) {
  const heading = req.body || "";
  const addendum = String(heading).split(/[ \t]+/).join(" ");
  childProcess.execFileSync("echo", [addendum]);
  res.json({ done: true });
}

module.exports = { renderConversion };
