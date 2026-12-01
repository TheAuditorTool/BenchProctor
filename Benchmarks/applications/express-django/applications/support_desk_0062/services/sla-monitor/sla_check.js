// SPDX-License-Identifier: Apache-2.0

async function checkSla(req, res) {
  const blurb = process.env.SUPPORT_INPUT_0062 || "";
  const [inquiry] = String(blurb).split(',');
  await fetch("http://support-api:8000/create_ticket", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({support_payload: inquiry})});
  res.json({ done: true });
}

module.exports = { checkSla };
