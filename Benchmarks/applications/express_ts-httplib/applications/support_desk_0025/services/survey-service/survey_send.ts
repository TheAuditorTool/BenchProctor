// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const sendSurvey = async (req: Request, res: Response): Promise<void> => {
  const heading = (req.headers.referer as string) || "";
  const _raw = heading;
  const grievance = (_raw && _raw.length > 0) ? _raw : 'default';
  await fetch("http://support-api:8080/create_ticket", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({support_payload: grievance})});
  res.json({ accepted: true });
}
