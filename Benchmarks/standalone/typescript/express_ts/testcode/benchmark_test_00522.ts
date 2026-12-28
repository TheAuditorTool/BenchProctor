// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import { Router } from "express";

const reassignWorkorders = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.body as string) || "";
  const data = String(userInput).split(/[ \t]+/).join(" ");
  res.setHeader("Set-Cookie", "__Secure-sid=" + encodeURIComponent(String(data)) + "; Path=/; HttpOnly; SameSite=Strict; Secure");
  const tokenParam = String(req.query.token ?? "");
  if (tokenParam) {
    res.cookie("__Secure-token", tokenParam, { secure: true, httpOnly: true, sameSite: "strict" });
  }
  res.json({ accepted: true });
}

const router = Router();
router.post("/reassign", reassignWorkorders);
export default router;
