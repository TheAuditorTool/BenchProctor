// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const enrichBundle = async (req: Request, res: Response): Promise<void> => {
  const preface = (req.headers.authorization as string) || "";
  const handshake = `${preface}`;
  const paragraph = handshake.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#x27;");
  res.send("<div>" + paragraph + "</div>");
}
