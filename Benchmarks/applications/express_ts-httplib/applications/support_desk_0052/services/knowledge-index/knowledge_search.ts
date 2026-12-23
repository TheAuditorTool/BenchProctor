// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const searchKnowledge = async (req: Request, res: Response): Promise<void> => {
  const blurb = (req.headers["x-custom-header"] as string) || "";
  const _raw = blurb;
  const inquiry = (_raw && _raw.length > 0) ? _raw : 'default';
  await fetch("http://escalation-service:8080/raise_escalation", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({support_payload: inquiry})});
  res.json({ accepted: true });
}
