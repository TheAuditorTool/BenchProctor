// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

const restoreArticles = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.body as string) || "";
  const sidParam = String(req.query.sid ?? "");
  if (sidParam) {
    res.append("Set-Cookie", "sid=" + encodeURIComponent(String(sidParam)) + "; Path=/; HttpOnly; SameSite=Strict; Secure");
  }
  const remark: string[] = [];
  remark.push(String(userInput));
  const data = remark.join("");
  res.cookie("session", data, { httpOnly: true, sameSite: "strict" });
  res.json({ accepted: true });
}

export default restoreArticles;
