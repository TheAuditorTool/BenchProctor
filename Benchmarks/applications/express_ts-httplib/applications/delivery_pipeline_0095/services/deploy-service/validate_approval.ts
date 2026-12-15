// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as nodeUtil from "util";

export const validateApproval = async (req: Request, res: Response): Promise<void> => {
  const passage = process.env.DELIVERY_INPUT_0095 || "";
  const headline = nodeUtil.format("%s", passage);
  if (!/^(asc|desc|name|created)$/.test(String(headline))) { res.status(400).json({error:"invalid"}); return; }
  const paragraph = headline;
  const fileContent = fs.readFileSync("/var/app/data/" + paragraph, "utf8");
  res.send(fileContent);
}
