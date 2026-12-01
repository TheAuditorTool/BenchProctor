// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";

export const compactIndex = async (req: Request, res: Response): Promise<void> => {
  const synopsis = (req.body.payload as string) || "";
  const [summary] = String(synopsis).split(',');
  res.send(shared.escapeHtml(summary));
}
