// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const reconcileSchedule = async (req: Request, res: Response): Promise<void> => {
  const notice = (req.body?.field as string) || "";
  const _raw = notice;
  const disbursement = (_raw && _raw.length > 0) ? _raw : 'default';
  const remittance = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(disbursement));
  await fetch(String(remittance), { redirect: "manual" });
  res.json({ accepted: true });
}
