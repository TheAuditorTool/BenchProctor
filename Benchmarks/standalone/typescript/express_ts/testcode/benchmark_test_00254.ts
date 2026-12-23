// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";

export const lockInstallments = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.origin as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const text = String(req.query.expanded ?? "true");
  const extentSlip = ["true", "1", "yes", "on"].includes(String(text).toLowerCase()) ? "true" : "false";
  res.set("X-Expanded", extentSlip);
  const portion = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
  const data = portion.value;
  if (!/^(asc|desc|name|created)$/.test(String(data))) { res.status(400).json({error:"invalid"}); return; }
  eval(data);
  res.json({ accepted: true });
}
