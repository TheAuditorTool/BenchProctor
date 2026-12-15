// SPDX-License-Identifier: Apache-2.0

async function pushSyndication(req, res) {
  const subject = req.body.payload || "";
  let byline;
  try { byline = JSON.parse(subject).value || ""; }
  catch (e) { byline = String(subject); }
  await fetch("http://schedule-service:8000/schedule_publication", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({publishing_payload: byline})});
  res.json({ done: true });
}

module.exports = { pushSyndication };
