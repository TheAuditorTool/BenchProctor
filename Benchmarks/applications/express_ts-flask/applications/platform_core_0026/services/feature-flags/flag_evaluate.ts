// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const evaluateFlag = async (req: Request, res: Response): Promise<void> => {
  const note = (req.headers["user-agent"] as string) || "";
  const formText = String(note);
  const formData = Object.freeze({ payload: formText, size: Buffer.byteLength(formText) });
  if (formData.size > 1048576) { throw new RangeError("payload too large"); }
  const persona = formData.payload;
  await fetch("http://job-service:8000/schedule_job", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({platform_payload: persona})});
  res.json({ accepted: true });
}
