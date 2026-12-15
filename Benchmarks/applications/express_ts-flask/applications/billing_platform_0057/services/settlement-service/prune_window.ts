// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";

export const pruneWindow = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body?.field as string) || "";
  const caption = joi.string().validate(requestValue).value;
  const remittance = String(caption).replace(/\u0000/g, "");
  res.set("Content-Type", "text/html; charset=utf-8");
  res.end("<section>" + remittance + "</section>"); return;
}
