// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function pinDispatches(req, res) {
  const requestValue = Buffer.from(String(req.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  function unfoldPiece(content) { return String(content).normalize("NFC"); }
  const data = unfoldPiece(userInput);
  res.send(String(data).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#x27;"));
}

module.exports = { pinDispatches };
