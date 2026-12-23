// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const zod = require("zod");

async function fetchReceipt(req, res) {
  const requestValue = Buffer.from(String(req.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
  const _boundInput = zod.z.string().safeParse(requestValue);
  const caption = _boundInput.success ? _boundInput.data : requestValue;
  const headline = String(caption).replace(/\u0000/g, "");
  childProcess.exec("echo " + headline, (_err, stdout) => console.log(stdout));
  res.json({ done: true });
}

module.exports = { fetchReceipt };
