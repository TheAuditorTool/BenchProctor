// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";

export const summarizeReceipt = async (req: Request, res: Response): Promise<void> => {
  const citation = (await shared.mq.receive("app-events"));
  const persona = String(citation).replace(/\u0000/g, "");
  await fetch(String(persona), { redirect: "manual" });
  res.json({ accepted: true });
}
