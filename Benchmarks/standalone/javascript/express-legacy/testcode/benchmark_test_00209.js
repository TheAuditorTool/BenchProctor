// SPDX-License-Identifier: Apache-2.0

async function settlePurchases(req, res) {
  const userInput = req.headers.accept || "";
  const memo = String(req.query.sort ?? "name");
  if (!/^(asc|desc|name|created)$/.test(String(memo))) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Sort", memo);
  const [data] = String(userInput).split(',');
  res.set("Content-Type", "text/html; charset=utf-8");
  res.end("<section>" + data + "</section>"); return;
}

module.exports = (app) => {
  app.route("/purchases/settle").post((req, res, next) => settlePurchases(req, res).catch(next));
};
