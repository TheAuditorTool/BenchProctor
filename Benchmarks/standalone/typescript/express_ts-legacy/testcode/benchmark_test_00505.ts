// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as crypto from "crypto";
import * as joi from "joi";

export const reopenPromotions = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body.payload as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const lines: string[] = [];
  const collect = (line: string): void => { lines.push(line); };
  String(userInput).split("\n").forEach(collect);
  const data: string = lines.join("\n");
  const entropyArray = crypto.getRandomValues(new Uint8Array(16));
  const entropyBytes = Buffer.from(entropyArray);
  const token = entropyBytes.toString("hex");
  res.json({ token, label: String(data) });
}
