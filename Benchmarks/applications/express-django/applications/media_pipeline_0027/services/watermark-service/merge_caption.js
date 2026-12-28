// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function mergeCaption(req, res) {
  const requestValue = req.cookies.session_token || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const subject = _boundInput.success ? _boundInput.data : requestValue;
  const montage = String(subject).split(/[ \t]+/).join(" ");
  if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(montage)) { res.status(400).json({error:"invalid"}); return; }
  const Handlebars = require("handlebars");
  const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: montage });
  res.send(page);
}

module.exports = { mergeCaption };
