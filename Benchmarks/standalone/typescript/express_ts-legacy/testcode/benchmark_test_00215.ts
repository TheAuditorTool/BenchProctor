// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";

export const holdTickets = async (req: Request, res: Response): Promise<void> => {
  const requestValue = ((req as any).files?.[0]?.buffer?.toString("utf8") as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const languageParam = String(req.query.language ?? "en");
  res.append("Set-Cookie", "__Secure-language=" + encodeURIComponent(String(languageParam)) + "; Path=/; HttpOnly; SameSite=Strict; Secure");
  res.append("Set-Cookie", "session=" + encodeURIComponent(String(userInput)) + "; Path=/; HttpOnly; SameSite=Strict");
  res.json({ accepted: true });
}
