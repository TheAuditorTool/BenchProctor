// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function fetchReceipt(req, res) {
  const requestValue = (req.files && req.files[0] && req.files[0].buffer.toString("utf8")) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const footnote = _boundInput.success ? _boundInput.data : requestValue;
  res.send("<div>" + footnote + "</div>");
}

module.exports = { fetchReceipt };
