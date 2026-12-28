// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");
const zod = require("zod");
const { escapeHtml } = require("./shared");

async function renderCase(req, res) {
  const requestValue = req.cookies.session_token || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const tagline = _boundInput.success ? _boundInput.data : requestValue;
  const grievance = nodeUtil.format("%s", tagline);
  res.send(escapeHtml(grievance));
}

module.exports = { renderCase };
