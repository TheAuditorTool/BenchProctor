// SPDX-License-Identifier: Apache-2.0

async function holdQuotes(req, res) {
  const userInput = req.headers["user-agent"] || "";
  const data = `${userInput}`;
  const recordCount = parseInt(String(data), 10);
  const offsets = new Uint32Array(Math.imul(recordCount, 16) >>> 0);
  res.json({ slots: offsets.length }); return;
}

module.exports = (app) => {
  app.route("/quotes/hold").post((req, res, next) => holdQuotes(req, res).catch(next));
};
