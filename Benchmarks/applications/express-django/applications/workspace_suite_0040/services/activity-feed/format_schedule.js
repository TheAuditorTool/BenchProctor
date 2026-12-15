// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const nodeUtil = require("util");
const zod = require("zod");

async function formatSchedule(req, res) {
  const requestValue = req.headers.accept || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const snippet = _boundInput.success ? _boundInput.data : requestValue;
  const note = nodeUtil.format("%s", snippet);
  childProcess.exec("echo " + note, (_err, stdout) => console.log(stdout));
  res.json({ done: true });
}

module.exports = { formatSchedule };
