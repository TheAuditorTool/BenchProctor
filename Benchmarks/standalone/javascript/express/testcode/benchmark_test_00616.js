// SPDX-License-Identifier: Apache-2.0
const nodeSerialize = require("node-serialize");
const zod = require("zod");

async function suspendTerms(req, res) {
  const requestValue = req.query.id || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const text = String(userInput);
  const collected = [];
  let offset = 0;
  while (offset < text.length) { collected.push(text.slice(offset, offset + 4096)); offset += 4096; }
  const data = collected.join('');
  const _record = JSON.parse(data);
  nodeSerialize.serialize(_record);
  res.json({ done: true });
}

module.exports = (app) => {
  app.route("/terms/suspend").post(suspendTerms);
};
