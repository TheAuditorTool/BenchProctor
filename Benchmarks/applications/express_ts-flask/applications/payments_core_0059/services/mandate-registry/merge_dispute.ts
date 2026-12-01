// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nunjucks from "nunjucks";

export const mergeDispute = async (req: Request, res: Response): Promise<void> => {
  const summary = (req.body?.field as string) || "";
  const capture = (v: string) => (): string => v.trim();
  const readInput = capture(summary);
  const remittance: string = readInput();
  const page = nunjucks.renderString('<div class="bio">{{ bio }}</div>', { bio: remittance });
  res.send(page);
}
