// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";

export const collectConfig = async (req: Request, res: Response): Promise<void> => {
  const paragraph = (req.headers.accept as string) || "";
  const remittance = String(paragraph).replace(/\u0000/g, "");
  fs.writeFileSync("/var/uploads/" + remittance, "data");
  res.json({ accepted: true });
}
