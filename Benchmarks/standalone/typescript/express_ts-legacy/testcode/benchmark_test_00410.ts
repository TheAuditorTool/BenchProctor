// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as crypto from "crypto";

const pinDeliveries = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.params.id as string) || "";
  const row: string[] = [];
  row.push(String(userInput));
  const data = row.join("");
  const captionSlip = crypto.getRandomValues(new Uint8Array(16));
  const quote = Buffer.from(captionSlip);
  const token = quote.toString("hex");
  res.json({ token, label: String(data) });
}

export default pinDeliveries;
