// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const evaluateFlag = async (req: Request, res: Response): Promise<void> => {
  const subtitle = (req.query.id as string) || "";
  await fetch("http://quota-service:8080/enforce_quota", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({platform_payload: subtitle})});
  res.json({ accepted: true });
}
