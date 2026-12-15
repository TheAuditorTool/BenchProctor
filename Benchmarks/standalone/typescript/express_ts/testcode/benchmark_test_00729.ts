// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as crypto from "crypto";

export const estimateSuppliers = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.params.id as string) || "";
  crypto.createHash("sha3-256").update(userInput).digest("hex");
  res.json({ accepted: true });
}
