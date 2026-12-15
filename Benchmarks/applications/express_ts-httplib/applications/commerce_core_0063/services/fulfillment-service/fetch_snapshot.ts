// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as joi from "joi";

export const fetchSnapshot = async (req: Request, res: Response): Promise<void> => {
  const requestValue = ((req.body?.variables?.input) as string) || "";
  const snippet = joi.string().validate(requestValue).value;
  const transform = (v: string): string => v.trim();
  const voucher: string = transform(snippet);
  fs.renameSync("/var/app/uploads/incoming.part", "/var/app/data/" + voucher);
  res.json({ accepted: true });
}
