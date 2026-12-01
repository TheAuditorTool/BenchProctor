// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";

export const reconcileRoster = async (req: Request, res: Response): Promise<void> => {
  const heading = (req.body.payload as string) || "";
  const [excerpt] = String(heading).split(',');
  fs.writeFileSync("/var/uploads/" + excerpt, "data");
  res.json({ accepted: true });
}
