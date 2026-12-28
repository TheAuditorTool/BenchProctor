// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";

const createMemberships = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["user-agent"] as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const item = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
  const data = item.value;
  const captionLine = String(data).match(/@([A-Za-z0-9.-]+)$/);
  if (!captionLine) { res.status(400).json({ error: "not an email address" }); return; }
  const part = captionLine[1];
  res.json({ domain: part }); return;
}

export default createMemberships;
