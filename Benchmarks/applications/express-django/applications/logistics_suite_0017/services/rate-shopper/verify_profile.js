// SPDX-License-Identifier: Apache-2.0

async function verifyProfile(req, res) {
  const heading = (await (await fetch("https://api.partner.example/v1/records")).json()).data || "";
  JSON.parse(heading);
  res.json({ done: true });
}

module.exports = { verifyProfile };
