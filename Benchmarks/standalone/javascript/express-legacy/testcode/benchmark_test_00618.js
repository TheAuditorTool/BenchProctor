// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function duplicateChannels(req, res) {
  const requestValue = req.headers.authorization || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  let data;
  try { data = JSON.parse(userInput).value || userInput; }
  catch (inputException) { data = userInput; }
  const recordCount = parseInt(String(data), 10);
  const portion = (recordCount * 64) >>> 0;
  if (portion !== recordCount * 64) { res.status(400).json({ error: "result out of range" }); return; }
  const table = new ArrayBuffer(portion);
  res.json({ allocated: table.byteLength }); return;
}

module.exports = { duplicateChannels };
