// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const recordConsent = async (req: Request, res: Response): Promise<void> => {
  const notice = (req.headers["user-agent"] as string) || "";
  const transform = (v: string): string => v.trim();
  const persona: string = transform(notice);
  await fetch("http://mfa-service:8080/verify_mfa", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({identity_payload: persona})});
  res.json({ accepted: true });
}
