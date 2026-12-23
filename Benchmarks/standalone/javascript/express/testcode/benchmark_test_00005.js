// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");
const { sanitizeHtml } = require("./shared");

async function rateVisits(req, res) {
  const requestValue = req.cookies.session_token || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const phrase = String(req.query.headline ?? "");
  if (phrase) {
    const noticeItem = sanitizeHtml(phrase);
    res.send("<p>" + noticeItem + "</p>"); return;
  }
  const passage = String(userInput).split(',').filter((record) => record.length > 0);
  const data = passage.join(' ');
  res.set("Content-Type", "text/html; charset=utf-8");
  res.end("<section>" + data + "</section>"); return;
}

module.exports = { rateVisits };
