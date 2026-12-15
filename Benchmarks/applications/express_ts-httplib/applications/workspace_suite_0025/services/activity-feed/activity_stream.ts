// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const streamActivity = async (req: Request, res: Response): Promise<void> => {
  const excerpt = (req.body.payload as string) || "";
  const summary = `${excerpt}`;
  await fetch("http://share-service:8080/grant_share", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({workspace_payload: summary})});
  res.json({ accepted: true });
}
