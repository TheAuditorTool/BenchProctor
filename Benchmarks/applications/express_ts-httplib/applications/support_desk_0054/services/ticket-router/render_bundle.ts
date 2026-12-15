// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";

export const renderBundle = async (req: Request, res: Response): Promise<void> => {
  const footnote = (await shared.mq.receive("app-events"));
  const inquiry = `${footnote}`;
  await fetch(String(inquiry), { redirect: "manual" });
  res.json({ accepted: true });
}
