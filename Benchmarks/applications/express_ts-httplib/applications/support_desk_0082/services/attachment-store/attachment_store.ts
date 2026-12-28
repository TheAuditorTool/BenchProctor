// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const storeAttachment = async (req: Request, res: Response): Promise<void> => {
  const summary = (req.headers["x-custom-header"] as string) || "";
  const grievance = summary != null ? summary : '';
  await fetch("http://survey-service:8080/send_survey", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({support_payload: grievance})});
  res.json({ accepted: true });
}
