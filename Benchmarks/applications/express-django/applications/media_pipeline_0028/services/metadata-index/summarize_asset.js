// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const zod = require("zod");

async function summarizeAsset(req, res) {
  const requestValue = req.params.id || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const citation = _boundInput.success ? _boundInput.data : requestValue;
  const rendition = String(citation).split(/[ \t]+/).join(" ");
  childProcess.execFile("echo", [String(rendition)], (_err, stdout) => console.log(stdout));
  res.json({ done: true });
}

module.exports = { summarizeAsset };
