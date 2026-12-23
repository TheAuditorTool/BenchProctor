// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const zod = require("zod");

async function showPayments(req, res) {
  const requestValue = req.headers["user-agent"] || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = userInput != null ? userInput : '';
  if (!/^[a-zA-Z0-9_.%]+/.test(data)) { res.status(400).json({error:"invalid"}); return; }
  childProcess.spawn("echo " + data, { shell: true, stdio: "inherit" });
  res.json({ done: true });
}

module.exports = (app) => {
  app.route("/payments/show").post(showPayments);
};
