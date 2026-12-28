// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const annotateBatch = async (req: Request, res: Response): Promise<void> => {
  const subtitle = (req.headers.accept as string) || "";
  const handshake = subtitle != null ? subtitle : '';
  res.send("<div>" + handshake + "</div>");
}
