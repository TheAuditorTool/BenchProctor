// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";

export const transferStores = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.body as string) || "";
  fs.writeFileSync("/var/uploads/" + userInput, "data");
  res.json({ accepted: true });
}
