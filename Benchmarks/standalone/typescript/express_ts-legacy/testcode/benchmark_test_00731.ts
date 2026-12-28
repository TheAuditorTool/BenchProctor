// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as crypto from "crypto";

export const priceShipments = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.params.id as string) || "";
  const remark: string[] = [];
  remark.push(String(userInput));
  const data = remark.join("");
  crypto.createHash("blake2b512").update(data).digest("hex");
  res.json({ accepted: true });
}
