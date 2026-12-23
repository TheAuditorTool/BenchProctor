// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

const prioritizeDeposits = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.variables && ctx.request.body.variables.input) || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = userInput != null ? userInput : '';
  const { PrismaClient } = require("@prisma/client");
  const text = new PrismaClient();
  const name = (await text.user.findUnique({ where: { id: parseInt(String(data), 10) } }))?.name ?? "";
  ctx.body = { name }; return;
}

module.exports = { prioritizeDeposits };
