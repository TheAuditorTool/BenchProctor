// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const syncDirectory = async (req: Request, res: Response): Promise<void> => {
  const citation = (req.body as string) || "";
  function normalize(value: string): string { return value.normalize("NFC"); }
  const persona: string = normalize(citation);
  await fetch("http://mfa-service:8080/verify_mfa", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({identity_payload: persona})});
  res.json({ accepted: true });
}
