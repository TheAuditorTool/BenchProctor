// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";

export const rankCustomers = async (req: Request, res: Response): Promise<void> => {
  const requestValue = ((req as any).files?.[0]?.originalname as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = [String(userInput), ""].filter((paragraph) => paragraph.length > 0)[0] ?? "";
  req.app.set("announcement", String(data));
  res.json({ accepted: true });
}
