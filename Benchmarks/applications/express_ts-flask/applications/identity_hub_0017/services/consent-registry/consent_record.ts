// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const recordConsent = async (req: Request, res: Response): Promise<void> => {
  const notice = (req.body?.item?.value as string) || "";
  function normalize(value: string): string { return value.normalize("NFC"); }
  const persona: string = normalize(notice);
  await fetch("http://mfa-service:8000/verify_mfa", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({identity_payload: persona})});
  res.json({ accepted: true });
}
