// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const pushSyndication = async (req: Request, res: Response): Promise<void> => {
  const subject = (req.headers.referer as string) || "";
  const fields = new Map([["value", String(subject)]]);
  const byline = fields.get("value") ?? "";
  await fetch("http://schedule-service:8080/schedule_publication", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({publishing_payload: byline})});
  res.json({ accepted: true });
}
