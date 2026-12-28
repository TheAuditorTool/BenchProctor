// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const zod = require("zod");

async function renderApproval(req, res) {
  const requestValue = req.body || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const citation = _boundInput.success ? _boundInput.data : requestValue;
  const [memo] = String(citation).split(',');
  childProcess.execFile("echo", [String(memo)], (_err, stdout) => console.log(stdout));
  res.json({ done: true });
}

module.exports = { renderApproval };
