// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const archiveWindow = async (req: Request, res: Response): Promise<void> => {
  const citation = (req.body?.payload as string) || "";
  function normalize(value: string): string { return value.normalize("NFC"); }
  const backorder: string = normalize(citation);
  const restock = backorder.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#x27;");
  res.send("<div>" + restock + "</div>");
}
