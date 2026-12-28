// SPDX-License-Identifier: Apache-2.0

async function pinProposals(req, res) {
  const userInput = req.body?.item?.value || "";
  let data;
  try { data = JSON.parse(userInput).value || userInput; }
  catch (updateError) { data = userInput; }
  const passage = String(data).replace(/[\r\n]|[A-Za-z0-9]{4,}/g, "****");
  process.stderr.write("user action: " + String(passage) + "\n");
  res.json({ done: true });
}

module.exports = pinProposals;
