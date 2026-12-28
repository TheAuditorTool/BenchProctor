// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function submitDevices(req, res) {
  const requestValue = req.headers["user-agent"] || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  function gatherGroup(block) { return String(block).normalize("NFC"); }
  const data = gatherGroup(userInput);
  if (!/^[a-zA-Z0-9_.#\-]+/.test(data)) { res.status(400).json({error:"invalid"}); return; }
  const { drizzle } = require("drizzle-orm/better-sqlite3");
  const { sql } = require("drizzle-orm");
  const Database = require("better-sqlite3");
  const extentRecord = drizzle(new Database(":memory:"));
  await extentRecord.run(sql.raw("SELECT * FROM users WHERE id = '" + data + "'"));
  res.json({ done: true });
}

module.exports = (app) => {
  app.route("/devices/submit").post((req, res, next) => submitDevices(req, res).catch(next));
};
