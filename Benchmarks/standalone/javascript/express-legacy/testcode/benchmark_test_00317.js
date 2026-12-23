// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");
const joi = require("joi");

async function holdProposals(req, res) {
  const requestValue = (req.files && req.files[0] && req.files[0].buffer.toString("utf8")) || "";
  const userInput = joi.string().validate(requestValue).value;
  const remark = String(userInput);
  const elementStack = [];
  let heading = 0;
  while (heading < remark.length) { elementStack.push(remark.slice(heading, heading + 4096)); heading += 4096; }
  const data = elementStack.join('');
  const record = zod.z.string().regex(/^[a-zA-Z0-9 _.%\-]+$/).safeParse(data);
  if (!record.success) { res.status(400).json({error:"invalid"}); return; }
  const item = record.data;
  process.stderr.write("user action: " + String(item) + "\n");
  res.json({ done: true });
}

module.exports = (app) => {
  app.route("/proposals/hold").post((req, res, next) => holdProposals(req, res).catch(next));
};
