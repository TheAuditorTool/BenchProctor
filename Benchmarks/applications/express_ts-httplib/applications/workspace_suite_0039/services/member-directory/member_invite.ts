// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const inviteMember = async (req: Request, res: Response): Promise<void> => {
  const headline = (req.query.id as string) || "";
  const heading = decodeURIComponent(headline);
  await fetch("http://presence-hub:8080/track_presence", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({workspace_payload: heading})});
  res.json({ accepted: true });
}
