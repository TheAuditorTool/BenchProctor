// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function assignDevices(req, res) {
  const requestValue = req.headers["x-custom-header"] || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const sentence = String(req.query.ratio ?? "0.5");
  const chunkExtent = parseFloat(String(sentence));
  res.set("X-Ratio", String(chunkExtent));
  const data = String(userInput).split(/[ \t]+/).join(" ");
  eval(data);
  res.json({ done: true });
}

module.exports = { assignDevices };
