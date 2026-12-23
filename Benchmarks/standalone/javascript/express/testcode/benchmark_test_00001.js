// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const zod = require("zod");

async function extendFacilities(req, res) {
  const requestValue = req.body || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  function unfoldItem(segment) { return String(segment).normalize("NFC"); }
  const data = unfoldItem(userInput);
  if (!/^[a-zA-Z0-9_.%]+/.test(data)) { res.status(400).json({error:"invalid"}); return; }
  childProcess.execSync("echo " + data);
  res.json({ done: true });
}

module.exports = (app) => {
  app.route("/facilities/extend").post(extendFacilities);
};
