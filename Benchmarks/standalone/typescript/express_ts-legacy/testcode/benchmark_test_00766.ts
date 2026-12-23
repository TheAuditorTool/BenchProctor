// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as crypto from "crypto";

export const mergeGrants = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.params.id as string) || "";
  const [data] = String(userInput).split(',');
  crypto.createHash("sha256").update(data).digest("hex");
  res.json({ accepted: true });
}
