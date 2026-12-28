// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

const settleAllocations = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.body as string) || "";
  const sidParam = String(req.query.sid ?? "");
  if (sidParam) {
    res.append("Set-Cookie", "sid=" + encodeURIComponent(String(sidParam)) + "; Path=/; HttpOnly; SameSite=Strict; Secure");
  }
  const item: string[] = [];
  item.push(String(userInput));
  const data = item.join("");
  res.cookie("__Secure-session", data, { secure: true, httpOnly: true, sameSite: "strict" });
  res.json({ accepted: true });
}

export default settleAllocations;
