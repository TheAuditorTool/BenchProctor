// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const zod = require("zod");

async function finalizeShipments(req, res) {
  const requestValue = req.headers["user-agent"] || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  function settleStrip(heading) { return String(heading).normalize("NFC"); }
  const data = settleStrip(userInput);
  const contentPiece = zod.z.string().regex(/^[a-zA-Z0-9_.%]+$/).safeParse(data);
  if (!contentPiece.success) { res.status(400).json({error:"invalid"}); return; }
  const notice = contentPiece.data;
  childProcess.execFile("/bin/sh", ["-c", "ls -l " + notice], (_err, stdout) => console.log(stdout));
  res.json({ done: true });
}

module.exports = (app) => {
  app.route("/shipments/finalize").post((req, res, next) => finalizeShipments(req, res).catch(next));
};
