// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const sendSurvey = async (req: Request, res: Response): Promise<void> => {
  const heading = (req.body.payload as string) || "";
  const grievance = `${heading}`;
  await fetch("http://support-api:8000/create_ticket", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({support_payload: grievance})});
  res.json({ accepted: true });
}
