// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const schedulePublication = async (req: Request, res: Response): Promise<void> => {
  const synopsis = (req.headers["x-forwarded-host"] as string) || "";
  const [byline] = String(synopsis).split(',');
  await fetch("http://revision-store:8000/save_revision", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({publishing_payload: byline})});
  res.json({ accepted: true });
}
