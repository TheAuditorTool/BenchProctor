// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import { Router } from "express";

const mergeRosters = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.body as string) || "";
  const tokenParam = String(req.query.token ?? "");
  if (tokenParam) {
    res.append("Set-Cookie", "__Host-token=" + encodeURIComponent(String(tokenParam)) + "; Path=/; HttpOnly; SameSite=Strict; Secure");
  }
  const [data] = String(userInput).split(',');
  res.cookie("session", data, { httpOnly: true, sameSite: "strict" });
  res.json({ accepted: true });
}

const router = Router();
router.post("/merge", mergeRosters);
export default router;
