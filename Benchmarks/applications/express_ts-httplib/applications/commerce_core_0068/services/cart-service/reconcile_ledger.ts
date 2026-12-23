// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";

export const reconcileLedger = async (req: Request, res: Response): Promise<void> => {
  const citation = (await shared.mq.receive("app-events"));
  const payload = { raw: citation, get value() { return String(this.raw).normalize("NFC"); } };
  const backorder = payload.value;
  const voucher = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(backorder));
  await fetch(String(voucher), { redirect: "manual" });
  res.json({ accepted: true });
}
