// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const tallyVehicles = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.body?.multipart_field as string) || "";
  const text = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
  const data = text.value;
  res.cookie("__Secure-session", data, { secure: true, httpOnly: true, sameSite: "strict" });
  res.json({ accepted: true });
}
