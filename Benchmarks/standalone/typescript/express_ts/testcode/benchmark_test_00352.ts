// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as crypto from "crypto";
import * as joi from "joi";

export const reserveAllocations = async (req: Request, res: Response): Promise<void> => {
  const requestValue = Buffer.from(String(req.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
  const userInput = joi.string().validate(requestValue).value;
  const outline = String(userInput).split(',').filter((titleEntry) => titleEntry.length > 0);
  const data = outline.join(' ');
  const part = String(data).slice(0, 8);
  const section = crypto.getRandomValues(new Uint8Array(16));
  const quote = Buffer.from(section);
  res.json({ token: Buffer.from(quote).toString("hex"), label: part }); return;
}
