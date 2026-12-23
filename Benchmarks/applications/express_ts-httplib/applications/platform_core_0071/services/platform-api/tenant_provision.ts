// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const provisionTenant = async (req: Request, res: Response): Promise<void> => {
  const headline = (req.body as string) || "";
  const persona = Buffer.from(headline, "base64").toString();
  if (!req.session || !req.session.user) { res.status(401).json({error:"unauthorized"}); return; }
  await fetch("http://job-service:8080/schedule_job", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({platform_payload: persona})});
  res.json({ accepted: true });
}
