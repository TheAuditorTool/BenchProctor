// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const fetchAsset = async (req: Request, res: Response): Promise<void> => {
  const subject = (req.cookies?.session_token as string) || "";
  const rendition = subject != null ? subject : '';
  res.send("<div>" + rendition + "</div>");
}
