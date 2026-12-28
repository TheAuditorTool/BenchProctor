// SPDX-License-Identifier: Apache-2.0

async function mergeShifts(req, res) {
  const userInput = req.body || "";
  let data;
  try { data = JSON.parse(userInput).value || userInput; }
  catch (storageCause) { data = userInput; }
  const sentence = String(data).replace(/[\r\n]|[A-Za-z0-9]{4,}/g, "****");
  process.stderr.write("user action: " + String(sentence) + "\n");
  res.json({ done: true });
}

module.exports = mergeShifts;
