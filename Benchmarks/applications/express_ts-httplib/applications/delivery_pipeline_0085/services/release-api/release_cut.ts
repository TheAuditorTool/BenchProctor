// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const cutRelease = async (req: Request, res: Response): Promise<void> => {
  const tagline = (req.query.id as string) || "";
  const notice = decodeURIComponent(tagline);
  await fetch("http://rollback-service:8080/trigger_rollback", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({delivery_payload: notice})});
  res.json({ accepted: true });
}
