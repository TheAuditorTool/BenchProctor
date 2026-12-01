// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as http from "http";

export const pruneRoster = async (req: Request, res: Response): Promise<void> => {
  const subtitle = (req.cookies?.session_token as string) || "";
  let gauge: string = '';
  const onInput = (v: string): void => { gauge = v; };
  onInput(subtitle);
  http.get(gauge);
  res.json({ accepted: true });
}
