// SPDX-License-Identifier: Apache-2.0

async function finalizeTrainings(req, res) {
  const userInput = req.query.id || "";
  let data;
  try { data = JSON.parse(userInput).value || userInput; }
  catch (e) { data = userInput; }
  const target = String(data);
  if (!target.startsWith("/") || target.startsWith("//") || target.includes("\\") || /[\x00-\x20]/.test(target)) { res.status(400).json({error:"invalid redirect"}); return; }
  const processed = target;
  res.redirect(processed);
}

module.exports = { finalizeTrainings };
