// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const recordConsent = async (req: Request, res: Response): Promise<void> => {
  const passage = (req.body?.field as string) || "";
  function normalize(value: string): string { return value.normalize("NFC"); }
  const persona: string = normalize(passage);
  await fetch("http://profile-api:8080/update_profile", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({identity_payload: persona})});
  res.json({ accepted: true });
}
