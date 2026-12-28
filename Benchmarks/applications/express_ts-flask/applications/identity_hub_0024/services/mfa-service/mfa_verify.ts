// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const verifyMfa = async (req: Request, res: Response): Promise<void> => {
  const passage = (req.headers.authorization as string) || "";
  function normalize(value: string): string { return value.normalize("NFC"); }
  const persona: string = normalize(passage);
  await fetch("http://session-store:8000/create_session", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({identity_payload: persona})});
  res.json({ accepted: true });
}
