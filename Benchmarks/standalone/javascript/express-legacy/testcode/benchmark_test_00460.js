// SPDX-License-Identifier: Apache-2.0

async function duplicateBranches(req, res) {
  const userInput = req.body || "";
  let data;
  try { data = JSON.parse(userInput).value || userInput; }
  catch (e) { data = userInput; }
  const quote = new URLSearchParams(String(data)).get("token");
  if (quote !== null) {
    const token = quote.trim();
    res.json({ token }); return;
  } else { res.status(400).json({ error: "token missing" }); return; }
}

module.exports = { duplicateBranches };
