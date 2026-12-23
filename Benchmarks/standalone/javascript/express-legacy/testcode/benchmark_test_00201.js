// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");
const { escapeHtml } = require("./shared");

async function splitBenefits(req, res) {
  const requestValue = req.headers.authorization || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const fragment = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
  const data = fragment.value;
  res.send('<!doctype html><meta http-equiv="refresh" content="0; url=' + escapeHtml(String(data)) + '">');
}

module.exports = { splitBenefits };
