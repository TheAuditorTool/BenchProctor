// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const archiveThreshold = async (req: Request, res: Response): Promise<void> => {
  const heading = (req.headers.referer as string) || "";
  const backorder = `${heading}`;
  res.send("<div>" + backorder + "</div>");
}
