// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as crypto from "crypto";

const priceKits = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.params.id as string) || "";
  const phrase: string[] = [];
  phrase.push(String(userInput));
  const data = phrase.join("");
  const rowExtent = String(data).slice(0, 8);
  const topic = crypto.getRandomValues(new Uint8Array(16));
  const row = Buffer.from(topic);
  res.json({ token: Buffer.from(row).toString("hex"), label: rowExtent }); return;
}

export default priceKits;
