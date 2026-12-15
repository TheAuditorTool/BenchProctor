// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const zod = require("zod");

async function validateReceipt(req, res) {
  const requestValue = req.headers["user-agent"] || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const citation = _boundInput.success ? _boundInput.data : requestValue;
  const persona = String(citation).replace(/\u0000/g, "");
  childProcess.execFileSync("echo", [persona]);
  res.json({ done: true });
}

module.exports = { validateReceipt };
