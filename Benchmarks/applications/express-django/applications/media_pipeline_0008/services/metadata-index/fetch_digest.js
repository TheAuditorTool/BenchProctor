// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const zod = require("zod");

async function fetchDigest(req, res) {
  const requestValue = Buffer.from(String(req.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
  const _boundInput = zod.z.string().safeParse(requestValue);
  const note = _boundInput.success ? _boundInput.data : requestValue;
  const [montage] = String(note).split(',');
  childProcess.execFile("ls", ["-l", "--", String(montage)], (_err, stdout) => console.log(stdout));
  res.json({ done: true });
}

module.exports = { fetchDigest };
