// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as crypto from "crypto";
import * as joi from "joi";

export const closeAppointments = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body?.payload as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const content: string[] = [];
  content.push(String(userInput));
  const data = content.join("");
  crypto.createHash("md5").update(data).digest("hex");
  res.json({ accepted: true });
}
