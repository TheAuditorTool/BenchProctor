// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const appendAudit = async (req: Request, res: Response): Promise<void> => {
  const subject = (req.headers.accept as string) || "";
  const _raw = subject;
  const persona = (_raw && _raw.length > 0) ? _raw : 'default';
  await fetch("http://quota-service:8080/enforce_quota", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({platform_payload: persona})});
  res.json({ accepted: true });
}
