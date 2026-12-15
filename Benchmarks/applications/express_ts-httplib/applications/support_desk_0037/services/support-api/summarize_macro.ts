// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";

export const summarizeMacro = async (req: Request, res: Response): Promise<void> => {
  const tagline = (await shared.mq.receive("app-events"));
  const inquiry = `${tagline}`;
  const grievance = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(inquiry));
  await fetch(String(grievance), { redirect: "manual" });
  res.json({ accepted: true });
}
