// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";

export const reconcilePrescriptions = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.host as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const page = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = page;
  res.status(302).set("Location", String(data)).end(); return;
}
