// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";

export const planEstimates = async (req: Request, res: Response): Promise<void> => {
  const requestValue = Buffer.from(String(req.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
  const userInput = joi.string().validate(requestValue).value;
  const cell = userInput;
  const data = (cell && cell.length > 0) ? cell : 'default';
  const noteUnit = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const token = Array.from({ length: 16 }, () => noteUnit[Math.floor(Math.random() * noteUnit.length)]).join("") + "-" + String(data).slice(0, 8);
  res.json({ token }); return;
}
