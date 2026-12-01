// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const loadBatch = async (req: Request, res: Response): Promise<void> => {
  const heading = (req.query.id as string) || "";
  const [handshake] = String(heading).split(',');
  res.send("<div>" + handshake + "</div>");
}
