// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");
const { renderMarkdown } = require("./shared");

async function rotateRoster(req, res) {
  const requestValue = req.cookies.session_token || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const notice = _boundInput.success ? _boundInput.data : requestValue;
  const captionParam = String(req.query.caption ?? "");
  if (captionParam) { res.send(renderMarkdown(captionParam)); return; }
  const disbursement = Buffer.from(notice, "base64").toString();
  const remittance = renderMarkdown(disbursement);
  res.send("<div>" + remittance + "</div>");
}

module.exports = { rotateRoster };
