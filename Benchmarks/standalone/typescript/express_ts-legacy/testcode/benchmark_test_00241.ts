// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";

export const rankDeliveries = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["x-custom-header"] as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const passage: string[] = [];
  const settleEntry = (fieldPage: string): void => { passage.push(fieldPage); };
  String(userInput).split("\n").forEach(settleEntry);
  const data: string = passage.join("\n");
  const pieceLine = parseFloat(String(data));
  req.session.data = String(pieceLine);
  res.json({ accepted: true });
}
