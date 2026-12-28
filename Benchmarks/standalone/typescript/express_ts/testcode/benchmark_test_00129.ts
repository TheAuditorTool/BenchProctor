// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";

export const pinCampaigns = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["x-forwarded-host"] as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const sidParam = String(req.query.sid ?? "");
  if (sidParam) {
    res.cookie("__Secure-sid", sidParam, { secure: true, httpOnly: true, sameSite: "strict" });
  }
  const data = String(userInput).replace(/\u0000/g, "");
  res.append("Set-Cookie", "session=" + encodeURIComponent(String(data)) + "; Path=/; HttpOnly; SameSite=Strict");
  res.json({ accepted: true });
}
