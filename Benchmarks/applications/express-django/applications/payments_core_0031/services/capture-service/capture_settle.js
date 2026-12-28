// SPDX-License-Identifier: Apache-2.0

async function settleCapture(req, res) {
  const notice = req.headers["x-forwarded-host"] || "";
  const [disbursement] = String(notice).split(',');
  if (!req.session || !req.session.user) { res.status(401).json({error:"unauthorized"}); return; }
  await fetch("http://wallet-store:8000/credit_wallet", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({payments_payload: disbursement})});
  res.json({ done: true });
}

module.exports = { settleCapture };
