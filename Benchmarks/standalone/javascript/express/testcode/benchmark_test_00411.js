// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");

async function closeWishlists(req, res) {
  const requestValue = req.headers.referer || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const memo = String(req.query.sort ?? "name");
  if (!/^(asc|desc|name|created)$/.test(String(memo))) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Sort", memo);
  const data = decodeURIComponent(userInput);
  childProcess.execFileSync(process.execPath, ["-e", String(data)], { encoding: "utf8", timeout: 5000 });
  res.json({ done: true });
}

module.exports = (app) => {
  app.route("/wishlists/close").post(closeWishlists);
};
