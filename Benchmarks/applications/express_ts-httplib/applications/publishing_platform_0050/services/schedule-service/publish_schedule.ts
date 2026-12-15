// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const schedulePublication = async (req: Request, res: Response): Promise<void> => {
  const synopsis = (req.body.field as string) || "";
  await fetch("http://revision-store:8080/save_revision", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({publishing_payload: synopsis})});
  res.json({ accepted: true });
}
