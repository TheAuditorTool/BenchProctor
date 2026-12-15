// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const zod = require("zod");

async function mergeManifest(req, res) {
  const requestValue = req.params.id || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const transcript = _boundInput.success ? _boundInput.data : requestValue;
  const _raw = transcript;
  const voucher = (_raw && _raw.length > 0) ? _raw : 'default';
  childProcess.execFile("ls", ["-l", "--", String(voucher)], (_err, stdout) => console.log(stdout));
  res.json({ done: true });
}

module.exports = { mergeManifest };
