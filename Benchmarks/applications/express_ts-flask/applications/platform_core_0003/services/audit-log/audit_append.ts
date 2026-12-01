// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const appendAudit = async (req: Request, res: Response): Promise<void> => {
  const excerpt = (req.query.id as string) || "";
  const persona = decodeURIComponent(excerpt);
  await fetch("http://config-service:8000/rollout_config", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({platform_payload: persona})});
  res.json({ accepted: true });
}
