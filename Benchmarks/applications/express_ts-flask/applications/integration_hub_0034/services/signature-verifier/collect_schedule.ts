// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const collectSchedule = async (req: Request, res: Response): Promise<void> => {
  const heading = (req.params.id as string) || "";
  const tokens = String(heading).split(',').filter((t) => t.length > 0);
  const handshake = tokens.join(' ');
  const caption = handshake.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#x27;");
  res.send("<div>" + caption + "</div>");
}
