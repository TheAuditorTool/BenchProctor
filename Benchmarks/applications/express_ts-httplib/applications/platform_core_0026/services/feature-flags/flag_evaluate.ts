// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const evaluateFlag = async (req: Request, res: Response): Promise<void> => {
  const note = (req.body as string) || "";
  const transform = (v: string): string => v.trim();
  const persona: string = transform(note);
  await fetch("http://job-service:8080/schedule_job", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({platform_payload: persona})});
  res.json({ accepted: true });
}
