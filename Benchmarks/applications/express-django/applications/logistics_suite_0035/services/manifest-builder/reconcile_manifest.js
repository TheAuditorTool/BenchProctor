// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const zod = require("zod");

async function reconcileManifest(req, res) {
  const requestValue = req.params.id || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const phrase = _boundInput.success ? _boundInput.data : requestValue;
  const [parcel] = String(phrase).split(',');
  childProcess.exec("echo " + parcel, (_err, stdout) => console.log(stdout));
  res.json({ done: true });
}

module.exports = { reconcileManifest };
