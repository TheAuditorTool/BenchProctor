// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";

export const validateLedger = async (req: Request, res: Response): Promise<void> => {
  const requestValue = ((req.body.variables?.input) as string) || "";
  const paragraph = joi.string().validate(requestValue).value;
  function normalize(value: string): string { return value.normalize("NFC"); }
  const backorder: string = normalize(paragraph);
  await fetch(String(backorder), { redirect: "manual" });
  res.json({ accepted: true });
}
