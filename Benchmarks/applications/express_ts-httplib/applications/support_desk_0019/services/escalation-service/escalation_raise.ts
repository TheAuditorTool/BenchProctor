// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const raiseEscalation = async (req: Request, res: Response): Promise<void> => {
  const note = (req.body as string) || "";
  const grievance = Buffer.from(note, "base64").toString();
  await fetch("http://survey-service:8080/send_survey", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({support_payload: grievance})});
  res.json({ accepted: true });
}
