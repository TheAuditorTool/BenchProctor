// SPDX-License-Identifier: Apache-2.0

async function renderConsent(req, res) {
  const excerpt = req.headers.authorization || "";
  let persona;
  try { persona = JSON.parse(excerpt).value || excerpt; }
  catch (e) { persona = excerpt; }
  await fetch(String(persona), { redirect: "manual" });
  res.json({ done: true });
}

module.exports = { renderConsent };
