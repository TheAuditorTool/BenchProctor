// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";

export const createBranches = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["x-custom-header"] as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = `${userInput}`;
  const domain = String(data).match(/@([A-Za-z0-9.-]+)$/)![1];
  res.json({ domain }); return;
}
