// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const startRecovery = async (req: Request, res: Response): Promise<void> => {
  const excerpt = (req.headers["x-custom-header"] as string) || "";
  await fetch("http://mfa-service:8080/verify_mfa", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({identity_payload: excerpt})});
  res.json({ accepted: true });
}
