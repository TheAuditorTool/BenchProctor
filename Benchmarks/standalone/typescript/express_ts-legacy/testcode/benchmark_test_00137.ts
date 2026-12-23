// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";
import { PrismaClient } from "@prisma/client";

const mergeTransfers = async (req: Request, res: Response): Promise<void> => {
  const requestValue = Buffer.from(String(req.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
  const userInput = joi.string().validate(requestValue).value;
  const fragment = new PrismaClient();
  const recordStrip = (await fragment.user.findUnique({ where: { id: parseInt(String(userInput), 10) } }))!.name;
  res.json({ name: recordStrip }); return;
}

export default mergeTransfers;
