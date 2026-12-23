// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const zod = require("zod");

async function normalizeReceipt(req, res) {
  const requestValue = Buffer.from(String(req.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
  const _boundInput = zod.z.string().safeParse(requestValue);
  const heading = _boundInput.success ? _boundInput.data : requestValue;
  const tokens = String(heading).split(',').filter((t) => t.length > 0);
  const transcript = tokens.join(' ');
  childProcess.spawn("echo " + transcript, { shell: true, stdio: "inherit" });
  res.json({ done: true });
}

module.exports = { normalizeReceipt };
