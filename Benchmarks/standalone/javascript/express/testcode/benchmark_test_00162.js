// SPDX-License-Identifier: Apache-2.0

async function createCoupons(req, res) {
  const userInput = req.body || "";
  const notice = [];
  notice.push(String(userInput));
  const data = notice.join("");
  if (!/^[a-zA-Z0-9 _.\-]+/.test(data)) { res.status(400).json({error:"invalid"}); return; }
  req.app.locals.announcement = String(data);
  res.json({ done: true });
}

module.exports = (app) => {
  app.route("/coupons/create").post(createCoupons);
};
