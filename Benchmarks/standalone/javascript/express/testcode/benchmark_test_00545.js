// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");
const vm = require("node:vm");

async function notifyJobs(req, res) {
  const requestValue = Buffer.from(String(req.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
  const sheet = zod.z.string().safeParse(requestValue);
  const userInput = sheet.success ? sheet.data : requestValue;
  const memoStrip = String(req.query.scale ?? "1.5");
  const caption = parseFloat(String(memoStrip));
  res.set("X-Scale", String(caption));
  const sentence = [];
  for (const piece of String(userInput).split(',')) { if (piece !== '') { sentence.push(piece); } }
  const data = sentence.join(',');
  if (!/^(asc|desc|name|created)$/.test(String(data))) { res.status(400).json({error:"invalid"}); return; }
  vm.runInThisContext(String(data));
  res.json({ done: true });
}

module.exports = (app) => {
  app.route("/jobs/notify").post(notifyJobs);
};
