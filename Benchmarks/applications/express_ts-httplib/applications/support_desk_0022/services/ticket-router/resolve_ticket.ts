// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";

export const resolveTicket = async (req: Request, res: Response): Promise<void> => {
  const snippet = (req.headers.referer as string) || "";
  const formData = Object.freeze({ payload: snippet });
  const grievance = formData.payload;
  if (!/^(asc|desc|name|created)$/.test(String(grievance))) { res.status(400).json({error:"invalid"}); return; }
  const inquiry = grievance;
  fs.writeFileSync("/var/uploads/" + inquiry, "data");
  res.json({ accepted: true });
}
