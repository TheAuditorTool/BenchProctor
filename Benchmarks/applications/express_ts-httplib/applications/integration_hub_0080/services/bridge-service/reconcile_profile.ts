// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";

export const reconcileProfile = async (req: Request, res: Response): Promise<void> => {
  const blurb = (req.headers["user-agent"] as string) || "";
  res.send(shared.escapeHtml(blurb));
}
