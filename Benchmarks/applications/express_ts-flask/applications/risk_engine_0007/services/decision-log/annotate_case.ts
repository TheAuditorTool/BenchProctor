// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as joi from "joi";

export const annotateCase = async (req: Request, res: Response): Promise<void> => {
  const requestValue = ((req as any).files?.[0]?.buffer?.toString("utf8") as string) || "";
  const headline = joi.string().validate(requestValue).value;
  const verdict = headline != null ? headline : '';
  fs.writeFileSync("/var/uploads/" + verdict, "data");
  res.json({ accepted: true });
}
