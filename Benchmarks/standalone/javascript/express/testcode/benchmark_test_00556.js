// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function pinBenefits(req, res) {
  const requestValue = Buffer.from(String(req.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const column = [];
  for (const headingItem of String(userInput).split(',')) { if (headingItem !== '') { column.push(headingItem); } }
  const data = column.join(',');
  if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(data)) { res.status(400).json({error:"invalid"}); return; }
  const Handlebars = require("handlebars");
  const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: data });
  res.send(page);
}

module.exports = { pinBenefits };
