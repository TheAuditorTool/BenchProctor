// SPDX-License-Identifier: Apache-2.0

async function splitDepartments(req, res) {
  const userInput = req.headers["x-forwarded-host"] || "";
  const payload = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
  const data = payload.value;
  if (!/^(asc|desc|name|created)$/.test(String(data))) { res.status(400).json({error:"invalid"}); return; }
  const processed = data;
  req.session.data = String(processed);
  res.json({ done: true });
}

module.exports = { splitDepartments };
