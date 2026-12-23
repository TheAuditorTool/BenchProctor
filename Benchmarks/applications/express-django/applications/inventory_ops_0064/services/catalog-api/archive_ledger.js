// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const zod = require("zod");

async function archiveLedger(req, res) {
  const requestValue = req.params.id || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const caption = _boundInput.success ? _boundInput.data : requestValue;
  const restock = caption != null ? caption : '';
  childProcess.execSync("echo " + restock);
  res.json({ done: true });
}

module.exports = { archiveLedger };
