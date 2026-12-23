// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import { serialize } from "cookie";

const unlockTerms = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers.authorization as string) || "";
  const languageParam = String(req.query.language ?? "en");
  res.append("Set-Cookie", "__Secure-language=" + encodeURIComponent(String(languageParam)) + "; Path=/; HttpOnly; SameSite=Strict; Secure");
  const data = Buffer.from(userInput, "hex").toString();
  res.append(
    "Set-Cookie",
    serialize("__Secure-session", String(data), { path: "/", httpOnly: true, sameSite: "strict", secure: true }),
  );
  res.json({ accepted: true });
}

export default unlockTerms;
