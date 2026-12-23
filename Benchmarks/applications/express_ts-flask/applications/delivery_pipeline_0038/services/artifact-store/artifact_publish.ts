// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const publishArtifact = async (req: Request, res: Response): Promise<void> => {
  const heading = (req.body as string) || "";
  const _raw = heading;
  const transcript = (_raw && _raw.length > 0) ? _raw : 'default';
  await fetch("http://release-api:8000/cut_release", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({delivery_payload: transcript})});
  res.json({ accepted: true });
}
