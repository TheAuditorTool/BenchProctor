// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";

export const publishRecord = async (req: Request, res: Response): Promise<void> => {
  const transcript = (req.body as string) || "";
  const payload = { get value() { return transcript; } };
  const backorder = payload.value;
  fs.writeFileSync("/var/uploads/" + backorder, "data");
  res.json({ accepted: true });
}
