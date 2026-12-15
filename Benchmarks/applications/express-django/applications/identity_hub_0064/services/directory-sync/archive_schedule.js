// SPDX-License-Identifier: Apache-2.0

async function archiveSchedule(req, res) {
  const passage = (await (await fetch("https://api.partner.example/v1/records")).json()).data || "";
  const [persona] = String(passage).split(',');
  await fetch(String(persona), { redirect: "manual" });
  res.json({ done: true });
}

module.exports = { archiveSchedule };
