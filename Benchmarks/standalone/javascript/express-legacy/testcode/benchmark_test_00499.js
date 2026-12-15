// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");

async function restoreReservations(req, res) {
  const userInput = req.query.id || "";
  const data = String(userInput).split(",").map((part) => part.trim()).join(",");
  const _coerced = parseFloat(String(data));
  const parsedNum = _coerced;
  childProcess.execFileSync(process.execPath, ["-e", String(parsedNum)], { encoding: "utf8", timeout: 5000 });
  res.json({ done: true });
}

module.exports = { restoreReservations };
