// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
import axios from "axios";

export const auditThreshold = async (req: Request, res: Response): Promise<void> => {
  const heading = (await shared.mq.receive("app-events"));
  const text: string = String(heading);
  const collected: string[] = [];
  let offset = 0;
  while (offset < text.length) { collected.push(text.slice(offset, offset + 4096)); offset += 4096; }
  const cohort: string = collected.join('');
  const gauge = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(cohort));
  await axios.post(String(gauge), { event: "report.ready" }, { timeout: 5000, maxRedirects: 0 });
  res.json({ accepted: true });
}
