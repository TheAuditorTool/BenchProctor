// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const publishArtifact = async (req: Request, res: Response): Promise<void> => {
  const caption = (req.headers.accept as string) || "";
  const [subject] = String(caption).split(',');
  await fetch("http://approval-gate:8000/request_approval", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({delivery_payload: subject})});
  res.json({ accepted: true });
}
