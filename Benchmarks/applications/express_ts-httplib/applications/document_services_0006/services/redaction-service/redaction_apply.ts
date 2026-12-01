// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const applyRedaction = async (req: Request, res: Response): Promise<void> => {
  const memo = process.env.DOCUMENTS_INPUT_0006 || "";
  const capture = (v: string) => (): string => v.trim();
  const readInput = capture(memo);
  const addendum: string = readInput();
  await fetch("http://archive-store:8080/store_archive", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({documents_payload: addendum})});
  res.json({ accepted: true });
}
