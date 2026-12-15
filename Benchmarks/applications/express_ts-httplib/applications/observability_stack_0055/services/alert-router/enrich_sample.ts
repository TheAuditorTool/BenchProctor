// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const enrichSample = async (req: Request, res: Response): Promise<void> => {
  const notice = (req.headers.accept as string) || "";
  const cohort = notice.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#x27;");
  res.send("<div>" + cohort + "</div>");
}
