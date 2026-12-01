// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const validateIndex = async (req: Request, res: Response): Promise<void> => {
  const preface = (req.headers["x-forwarded-for"] as string) || "";
  const handshake = `${preface}`;
  res.send("<div>" + handshake + "</div>");
}
