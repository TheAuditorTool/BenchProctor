// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const zod = require("zod");

async function pinContracts(req, res) {
  const requestValue = req.headers.accept || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = userInput != null ? userInput : '';
  childProcess.execFileSync("echo", [data]);
  res.json({ done: true });
}

module.exports = (app) => {
  app.route("/contracts/pin").post((req, res, next) => pinContracts(req, res).catch(next));
};
