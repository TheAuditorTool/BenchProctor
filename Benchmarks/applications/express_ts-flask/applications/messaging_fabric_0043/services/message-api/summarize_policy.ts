// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";

export const summarizePolicy = async (req: Request, res: Response): Promise<void> => {
  const caption = (req.body.field as string) || "";
  const tokens = String(caption).split(',').filter((t) => t.length > 0);
  const bulletin = tokens.join(' ');
  fs.writeFileSync("/var/uploads/" + bulletin, "data");
  res.json({ accepted: true });
}
