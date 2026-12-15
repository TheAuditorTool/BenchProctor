// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";

export const approveCourses = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["x-custom-header"] as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const options = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
  const data = options.value;
  let profile;
  try { profile = JSON.parse(String(data)); } catch (e) { res.status(400).json({ error: "malformed profile" }); return; }
  const city = String(profile?.address?.city ?? "").toUpperCase();
  res.json({ city }); return;
}
