// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function reschedulePledges(req, res) {
  const requestValue = req.cookies.session_token || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const portion = userInput;
  const data = (portion && portion.length > 0) ? portion : 'default';
  if (!/^(asc|desc|name|created)$/.test(String(data))) { res.status(400).json({error:"invalid"}); return; }
  const Handlebars = require("handlebars");
  const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: data });
  res.send(page);
}

module.exports = { reschedulePledges };
