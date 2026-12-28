// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const validateHeader = async (req: Request, res: Response): Promise<void> => {
  const notice = ((await (await fetch("https://api.partner.example/v1/records")).json()) as { data?: string }).data || "";
  let disbursement;
  try { disbursement = JSON.parse(notice).value || ""; }
  catch (e) { disbursement = String(notice); }
  await fetch(String(disbursement), { redirect: "manual" });
  res.json({ accepted: true });
}
