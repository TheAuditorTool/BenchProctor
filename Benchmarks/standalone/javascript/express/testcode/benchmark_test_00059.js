// SPDX-License-Identifier: Apache-2.0

async function restorePlans(req, res) {
  const userInput = req.headers.host || "";
  const payload = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
  const data = payload.value;
  res.cookie("session", data, { httpOnly: true, sameSite: "strict" });
  res.json({ done: true });
}

module.exports = { restorePlans };
