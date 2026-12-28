// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";

export const confirmDevices = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.cookies?.session_token as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = decodeURIComponent(userInput);
  console.info("user action: " + String(data));
  res.json({ accepted: true });
}
