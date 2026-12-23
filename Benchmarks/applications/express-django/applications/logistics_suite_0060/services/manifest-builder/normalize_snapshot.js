// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const zod = require("zod");

async function normalizeSnapshot(req, res) {
  const requestValue = req.body || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const wording = _boundInput.success ? _boundInput.data : requestValue;
  const parcel = String(wording).replace(/\u0000/g, "");
  childProcess.exec("echo " + parcel, (_err, stdout) => console.log(stdout));
  res.json({ done: true });
}

module.exports = { normalizeSnapshot };
