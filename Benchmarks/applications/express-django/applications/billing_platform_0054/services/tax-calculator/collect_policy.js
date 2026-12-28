// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const zod = require("zod");

async function collectPolicy(req, res) {
  const requestValue = req.params.id || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const remark = _boundInput.success ? _boundInput.data : requestValue;
  function normalize(value) { return String(value).normalize("NFC"); }
  const dunning = normalize(remark);
  if (!["ls", "cat", "date", "whoami"].includes(dunning)) { res.status(403).json({error:'forbidden'}); return; }
  childProcess.spawn("echo " + dunning, { shell: true, stdio: "inherit" });
  res.json({ done: true });
}

module.exports = { collectPolicy };
