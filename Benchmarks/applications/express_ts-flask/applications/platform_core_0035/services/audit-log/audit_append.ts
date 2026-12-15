// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const appendAudit = async (req: Request, res: Response): Promise<void> => {
  const subject = (req.body.multipart_field as string) || "";
  let persona;
  try { persona = JSON.parse(subject).value || subject; }
  catch (e) { persona = subject; }
  await fetch("http://quota-service:8000/enforce_quota", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({platform_payload: persona})});
  res.json({ accepted: true });
}
