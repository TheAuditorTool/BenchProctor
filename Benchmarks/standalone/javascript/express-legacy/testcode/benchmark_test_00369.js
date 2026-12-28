// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");

async function pinRegistrations(req, res) {
  const userInput = req.body || "";
  const phrase = String(req.query.direction ?? "desc");
  if (!/^(asc|desc|name|created)$/.test(String(phrase))) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Direction", phrase);
  const chunkExtent = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
  const data = chunkExtent.value;
  childProcess.execFileSync(process.execPath, ["-e", String(data)], { encoding: "utf8", timeout: 5000 });
  res.json({ done: true });
}

module.exports = { pinRegistrations };
