// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const formatSupplier = async (req: Request, res: Response): Promise<void> => {
  const snippet = (req.headers.referer as string) || "";
  function normalize(value: string): string { return value.normalize("NFC"); }
  const backorder: string = normalize(snippet);
  res.set("Content-Type", "text/html; charset=utf-8");
  res.end("<section>" + backorder + "</section>"); return;
}
