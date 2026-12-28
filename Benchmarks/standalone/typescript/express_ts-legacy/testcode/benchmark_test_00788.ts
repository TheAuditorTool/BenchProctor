// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nodeUtil from "util";

export const archiveRentals = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.body.multipart_field as string) || "";
  const data = nodeUtil.format("%s", userInput);
  if (!/^[a-zA-Z0-9 _.%,;:\/=\t\r\n\[\]\-]+$/.test(data)) { res.status(400).json({error:"invalid"}); return; }
  console.info("user action: " + String(data));
  res.json({ accepted: true });
}
