// SPDX-License-Identifier: Apache-2.0

async function batchPackages(req, res) {
  const userInput = req.headers.authorization || "";
  let data;
  try { data = JSON.parse(userInput).value || userInput; }
  catch (e) { data = userInput; }
  res.cookie("session", data, { httpOnly: true, sameSite: "strict" });
  res.json({ done: true });
}

module.exports = batchPackages;
