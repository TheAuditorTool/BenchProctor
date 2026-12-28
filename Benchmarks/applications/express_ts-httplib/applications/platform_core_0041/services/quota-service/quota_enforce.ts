// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const enforceQuota = async (req: Request, res: Response): Promise<void> => {
  const passage = (req.query.id as string) || "";
  await fetch("http://job-service:8080/schedule_job", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({platform_payload: passage})});
  res.json({ accepted: true });
}
