// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const archiveRecord = async (req: Request, res: Response): Promise<void> => {
  const passage = (req.body.field as string) || "";
  const tokens = String(passage).split(',').filter((t) => t.length > 0);
  const inquiry = tokens.join(' ');
  const grievance = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(inquiry));
  await fetch(String(grievance), { redirect: "manual" });
  res.json({ accepted: true });
}
