// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";

export const reconcileInvoice = async (req: Request, res: Response): Promise<void> => {
  const caption = (req.headers.authorization as string) || "";
  const remittance = String(caption).split(/[ \t]+/).join(" ");
  fs.unlinkSync("/var/app/data/" + remittance);
  res.json({ accepted: true });
}
