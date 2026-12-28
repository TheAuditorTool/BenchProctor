// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";

export const collectSchedule = async (req: Request, res: Response): Promise<void> => {
  const blurb = (await shared.mq.receive("app-events"));
  const voucher = String(blurb).split(",").map((part) => part.trim()).join(",");
  await fetch(String(voucher), { redirect: "manual" });
  res.json({ accepted: true });
}
