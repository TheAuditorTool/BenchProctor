// SPDX-License-Identifier: Apache-2.0
const nunjucks = require("nunjucks");
const zod = require("zod");

async function detailWarranties(req, res) {
  const requestValue = (req.files && req.files[0] && req.files[0].buffer.toString("utf8")) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const noteParam = String(req.query.note ?? "");
  if (noteParam) {
    res.send(nunjucks.renderString('<p class="note">{{ note }}</p>', { note: noteParam })); return;
  }
  const posting = [];
  for (const headingCard of String(userInput).split(',')) { if (headingCard !== '') { posting.push(headingCard); } }
  const data = posting.join(',');
  if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(data)) { res.status(400).json({error:"invalid"}); return; }
  res.send("<div>" + data + "</div>");
}

module.exports = { detailWarranties };
