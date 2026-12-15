// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const mintToken = async (req: Request, res: Response): Promise<void> => {
  const citation = (req.headers["x-forwarded-host"] as string) || "";
  const persona = citation != null ? citation : '';
  await fetch("http://recovery-service:8080/start_recovery", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({identity_payload: persona})});
  res.json({ accepted: true });
}
