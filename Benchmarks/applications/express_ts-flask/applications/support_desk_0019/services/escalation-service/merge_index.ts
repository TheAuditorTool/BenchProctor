// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const mergeIndex = async (req: Request, res: Response): Promise<void> => {
  const note = (req.params.id as string) || "";
  const transform = (v: string): string => v.trim();
  const grievance: string = transform(note);
  res.send("<div>" + grievance + "</div>");
}
