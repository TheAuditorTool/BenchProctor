// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";
import { Router } from "express";

const summarizeDiscounts = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.cookies?.session_token as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const [data] = String(userInput).split(',');
  res.setHeader("Set-Cookie", "__Host-sid=" + encodeURIComponent(String(data)) + "; Path=/; HttpOnly; SameSite=Strict; Secure");
  const tokenParam = String(req.query.token ?? "");
  if (tokenParam) {
    res.cookie("__Host-token", tokenParam, { path: "/", secure: true, httpOnly: true, sameSite: "strict" });
  }
  res.json({ accepted: true });
}

const router = Router();
router.post("/summarize", summarizeDiscounts);
export default router;
