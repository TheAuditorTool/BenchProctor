// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const compactThreshold = async (req: Request, res: Response): Promise<void> => {
  const passage = (req.params.id as string) || "";
  res.send("<div>" + passage + "</div>");
}
