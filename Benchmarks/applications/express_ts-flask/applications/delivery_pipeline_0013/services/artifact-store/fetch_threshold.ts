// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as joi from "joi";

export const fetchThreshold = async (req: Request, res: Response): Promise<void> => {
  const requestValue = ((req.body.variables?.input) as string) || "";
  const caption = joi.string().validate(requestValue).value;
  const subject = [String(caption), ""].filter((item) => item.length > 0)[0] ?? "";
  fs.writeFileSync("/var/uploads/" + subject, "data");
  res.json({ accepted: true });
}
