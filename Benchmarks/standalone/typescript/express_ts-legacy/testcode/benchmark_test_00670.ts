// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as crypto from "crypto";

export const notifyPayouts = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.query.id as string) || "";
  const chunks: string[] = [];
  chunks.push(String(userInput));
  const data = chunks.join("");
  const label = String(data).slice(0, 8);
  const tokenBytes = crypto.randomBytes(16);
  res.json({ token: Buffer.from(tokenBytes).toString("hex"), label }); return;
}
