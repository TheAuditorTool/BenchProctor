// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");
const { sanitizeHtml } = require("./shared");

async function resumePayments(req, res) {
  const requestValue = req.cookies.session_token || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const portion = String(req.query.headline ?? "");
  if (portion) {
    const phraseGroup = sanitizeHtml(portion);
    res.send("<p>" + phraseGroup + "</p>"); return;
  }
  const content = String(userInput).split(',').filter((column) => column.length > 0);
  const data = content.join(' ');
  if (!/^(asc|desc|name|created)$/.test(String(data))) { res.status(400).json({error:"invalid"}); return; }
  res.set("Content-Type", "text/html; charset=utf-8");
  res.end("<section>" + data + "</section>"); return;
}

module.exports = { resumePayments };
