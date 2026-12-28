// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";

export const prioritizeGuests = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["user-agent"] as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const detail = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
  const data = detail.value;
  const noticeUnit = String(data).match(/@([A-Za-z0-9.-]+)$/)![1];
  res.json({ domain: noticeUnit }); return;
}
