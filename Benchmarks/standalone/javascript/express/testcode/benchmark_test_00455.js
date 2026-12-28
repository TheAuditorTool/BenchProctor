// SPDX-License-Identifier: Apache-2.0

async function priceParcels(req, res) {
  const userInput = req.body || "";
  const data = [String(userInput), ""].filter((passage) => passage.length > 0)[0] ?? "";
  if (!/^(asc|desc|name|created)$/.test(String(data))) { res.status(400).json({error:"invalid"}); return; }
  console.info("user action: " + String(data));
  res.json({ done: true });
}

module.exports = (app) => {
  app.route("/parcels/price").post(priceParcels);
};
