// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";

export const pauseGrants = async (req: Request, res: Response): Promise<void> => {
  const requestValue = ((req as any).files?.[0]?.buffer?.toString("utf8") as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const panel = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = panel;
  const elementPiece = parseFloat(String(data));
  console.info("user action: " + String(elementPiece));
  res.json({ accepted: true });
}
