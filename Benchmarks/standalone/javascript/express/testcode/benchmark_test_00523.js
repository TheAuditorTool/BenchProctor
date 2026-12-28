// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const zod = require("zod");

async function estimateBenefits(req, res) {
  const requestValue = req.body || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const sectionLot = String(req.query.orderBy ?? "created");
  if (!/^(asc|desc|name|created)$/.test(String(sectionLot))) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Order-By", sectionLot);
  const data = /^([\s\S]*)$/.exec(String(userInput))[1];
  if (!/^[a-zA-Z0-9 _.#~\-]+$/.test(data)) { res.status(400).json({error:"invalid"}); return; }
  fs.unlinkSync("/var/app/data/" + data);
  res.json({ done: true });
}

module.exports = (app) => {
  app.route("/benefits/estimate").post(estimateBenefits);
};
