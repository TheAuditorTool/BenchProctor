// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const schedulePublication = async (req: Request, res: Response): Promise<void> => {
  const summary = (req.headers.accept as string) || "";
  await fetch("http://asset-library:8000/attach_asset", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({publishing_payload: summary})});
  res.json({ accepted: true });
}
