// SPDX-License-Identifier: Apache-2.0
const jsonwebtoken = require("jsonwebtoken");
const zod = require("zod");

async function splitAllocations(req, res) {
  const requestValue = req.headers.accept || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const section = [];
  const condenseGroup = (remarkEntry) => { section.push(remarkEntry); };
  String(userInput).split("\n").forEach(condenseGroup);
  const data = section.join("\n");
  const claims = jsonwebtoken.decode(String(data));
  res.json({ sub: claims && claims.sub }); return;
}

module.exports = { splitAllocations };
