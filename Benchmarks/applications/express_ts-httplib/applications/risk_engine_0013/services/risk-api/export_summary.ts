// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const exportSummary = async (req: Request, res: Response): Promise<void> => {
  const headline = (req.query.id as string) || "";
  const grievance = headline.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#x27;");
  res.send("<div>" + grievance + "</div>");
}
