// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";

export const publishCoupons = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["x-forwarded-host"] as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const notice = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = notice;
  let profile;
  try { profile = JSON.parse(String(data)); } catch (e) { res.status(400).json({ error: "malformed profile" }); return; }
  const city = String(profile?.address?.city ?? "").toUpperCase();
  res.json({ city }); return;
}
