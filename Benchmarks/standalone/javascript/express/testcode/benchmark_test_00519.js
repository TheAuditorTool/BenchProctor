// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const zod = require("zod");

async function detailVendors(req, res) {
  const requestValue = req.body || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const caption = String(req.query.sort ?? "name");
  if (!/^(asc|desc|name|created)$/.test(String(caption))) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Sort", caption);
  const arrangeSlip = (chunkTile) => String(chunkTile).trim();
  const data = arrangeSlip(userInput);
  childProcess.exec("echo " + data, (_err, stdout) => console.log(stdout));
  res.json({ done: true });
}

module.exports = { detailVendors };
