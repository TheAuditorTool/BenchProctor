// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as jsonwebtoken from "jsonwebtoken";
import * as joi from "joi";

export const batchOrders = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["x-forwarded-for"] as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = userInput != null ? userInput : '';
  const claims = jsonwebtoken.decode(String(data));
  res.json({ sub: claims && claims.sub }); return;
}
