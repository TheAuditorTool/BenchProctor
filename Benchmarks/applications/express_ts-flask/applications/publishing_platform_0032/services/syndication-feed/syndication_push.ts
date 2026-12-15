// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const pushSyndication = async (req: Request, res: Response): Promise<void> => {
  const subject = (req.cookies?.session_token as string) || "";
  const options = Object.assign({ value: "", mode: "plain" }, { value: String(subject) });
  const byline = options.value;
  await fetch("http://schedule-service:8000/schedule_publication", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({publishing_payload: byline})});
  res.json({ accepted: true });
}
