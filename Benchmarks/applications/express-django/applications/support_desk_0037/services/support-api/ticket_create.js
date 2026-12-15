// SPDX-License-Identifier: Apache-2.0

async function createTicket(req, res) {
  const tagline = req.headers.accept || "";
  const tokens = String(tagline).split(',').filter((t) => t.length > 0);
  const inquiry = tokens.join(' ');
  await fetch("http://ticket-router:8000/route_ticket", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({support_payload: inquiry})});
  res.json({ done: true });
}

module.exports = { createTicket };
