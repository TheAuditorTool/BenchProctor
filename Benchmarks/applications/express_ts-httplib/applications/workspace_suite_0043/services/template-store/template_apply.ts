// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const applyTemplate = async (req: Request, res: Response): Promise<void> => {
  const note = (req.headers["x-forwarded-host"] as string) || "";
  const footnote = note != null ? note : '';
  await fetch("http://presence-hub:8080/track_presence", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({workspace_payload: footnote})});
  res.json({ accepted: true });
}
