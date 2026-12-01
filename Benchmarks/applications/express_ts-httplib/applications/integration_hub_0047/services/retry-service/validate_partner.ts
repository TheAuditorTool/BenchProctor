// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";

export const validatePartner = async (req: Request, res: Response): Promise<void> => {
  const subtitle = process.env.INTEGRATIONS_INPUT_0047 || "";
  const handshake = subtitle != null ? subtitle : '';
  if (!/^(asc|desc|name|created)$/.test(String(handshake))) { res.status(400).json({error:"invalid"}); return; }
  const notice = handshake;
  const fileContent = fs.readFileSync("/var/app/data/" + notice, "utf8");
  res.send(fileContent);
}
