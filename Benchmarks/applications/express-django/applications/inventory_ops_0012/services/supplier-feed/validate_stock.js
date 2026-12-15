// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const zod = require("zod");

async function validateStock(req, res) {
  const requestValue = req.params.id || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const phrase = _boundInput.success ? _boundInput.data : requestValue;
  const trim = (v) => String(v).trim();
  const backorder = trim(phrase);
  childProcess.execFile("ls", ["-l", "--", String(backorder)], (_err, stdout) => console.log(stdout));
  res.json({ done: true });
}

module.exports = { validateStock };
