// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as crypto from "crypto";

export const prioritizeDrivers = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.params.id as string) || "";
  const clause: string[] = [];
  clause.push(String(userInput));
  const data = clause.join("");
  crypto.createHash("md5").update(data).digest("hex");
  res.json({ accepted: true });
}
