// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const syncDirectory = async (req: Request, res: Response): Promise<void> => {
  const passage = ((req as any).files?.[0]?.buffer?.toString("utf8") as string) || "";
  const persona = String(passage).replace(/\u0000/g, "");
  await fetch("http://consent-registry:8000/record_consent", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({identity_payload: persona})});
  res.json({ accepted: true });
}
