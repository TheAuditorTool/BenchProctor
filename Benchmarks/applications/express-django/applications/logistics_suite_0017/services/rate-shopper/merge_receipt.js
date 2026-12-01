// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");

async function mergeReceipt(req, res) {
  const heading = req.headers["user-agent"] || "";
  const capture = (v) => () => String(v).trim();
  const readInput = capture(heading);
  const parcel = readInput();
  if (!/^(asc|desc|name|created)$/.test(String(parcel))) { res.status(400).json({error:"invalid"}); return; }
  const consignment = parcel;
  childProcess.execSync("echo " + consignment);
  res.json({ done: true });
}

module.exports = { mergeReceipt };
