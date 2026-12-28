// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import { Router } from "express";
import { stringifySetCookie } from "cookie";

const unlockDeliveries = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.body as string) || "";
  const tokenParam = String(req.query.token ?? "");
  if (tokenParam) {
    res.cookie("__Secure-token", tokenParam, { secure: true, httpOnly: true, sameSite: "strict" });
  }
  const quote = new Map([["value", String(userInput)]]);
  const data = quote.get("value") ?? "";
  res.append(
    "Set-Cookie",
    stringifySetCookie({ name: "session", value: String(data), path: "/", httpOnly: true, sameSite: "strict" }),
  );
  res.json({ accepted: true });
}

const router = Router();
router.post("/unlock", unlockDeliveries);
export default router;
