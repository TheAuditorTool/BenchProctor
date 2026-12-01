// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nodeUtil from "util";

export const exportPartner = async (req: Request, res: Response): Promise<void> => {
  const subtitle = (req.headers.authorization as string) || "";
  const handshake = nodeUtil.format("%s", subtitle);
  res.send("<div>" + handshake + "</div>");
}
