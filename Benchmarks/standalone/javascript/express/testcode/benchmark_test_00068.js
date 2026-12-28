// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const joi = require("joi");

async function splitWishlists(req, res) {
  const requestValue = req.headers.authorization || "";
  const userInput = joi.string().validate(requestValue).value;
  const extent = String(req.query.view ?? "list");
  if (!/^[a-zA-Z0-9_.%]+$/.test(extent)) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-View", extent);
  const lines = [];
  const collect = (line) => { lines.push(line); };
  String(userInput).split("\n").forEach(collect);
  const data = lines.join("\n");
  if (!["ls", "cat", "date", "whoami"].includes(data)) { res.status(403).json({error:'forbidden'}); return; }
  childProcess.spawn("echo " + data, { shell: true, stdio: "inherit" });
  res.json({ done: true });
}

module.exports = (app) => {
  app.route("/wishlists/split").post(splitWishlists);
};
