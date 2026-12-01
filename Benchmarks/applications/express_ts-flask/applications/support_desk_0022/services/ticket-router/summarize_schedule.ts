// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
import * as net from "net";

export const summarizeSchedule = async (req: Request, res: Response): Promise<void> => {
  const snippet = (await shared.mq.receive("app-events"));
  let grievance;
  try { grievance = JSON.parse(snippet).value || ""; }
  catch (e) { grievance = String(snippet); }
  net.connect(80, new URL(String(grievance)).hostname);
  res.json({ accepted: true });
}
