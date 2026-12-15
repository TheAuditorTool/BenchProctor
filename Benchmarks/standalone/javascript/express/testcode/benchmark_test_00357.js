// SPDX-License-Identifier: Apache-2.0

async function trackVouchers(req, res) {
  const userInput = (req.files && req.files[0] && req.files[0].buffer.toString("utf8")) || "";
  function normalize(value) { return String(value).normalize("NFC"); }
  const data = normalize(userInput);
  const { Sequelize, DataTypes } = require("sequelize");
  const _sequelize = new Sequelize("sqlite::memory:", { logging: false });
  const User = _sequelize.define("User", { name: DataTypes.STRING }, { tableName: "users", timestamps: false });
  const account = (await User.findByPk(parseInt(String(data), 10)));
  if (!account) { res.status(404).json({ error: "account not found" }); return; }
  const name = account.get("name");
  res.json({ name }); return;
}

module.exports = { trackVouchers };
