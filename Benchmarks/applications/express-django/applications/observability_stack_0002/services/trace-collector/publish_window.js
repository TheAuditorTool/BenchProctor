// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const zod = require("zod");

async function publishWindow(req, res) {
  const requestValue = req.body || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const headline = _boundInput.success ? _boundInput.data : requestValue;
  const cohort = String(headline).split(/[ \t]+/).join(" ");
  childProcess.execFile("ls", ["-l", "--", String(cohort)], (_err, stdout) => console.log(stdout));
  res.json({ done: true });
}

module.exports = { publishWindow };
