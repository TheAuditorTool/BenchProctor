// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const exportSnapshot = async (req: Request, res: Response): Promise<void> => {
  const excerpt = (req.headers.accept as string) || "";
  const transform = (v: string): string => v.trim();
  const dossier: string = transform(excerpt);
  const addendum = dossier.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#x27;");
  res.send("<div>" + addendum + "</div>");
}
