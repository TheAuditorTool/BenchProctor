// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const pruneSummary = async (req: Request, res: Response): Promise<void> => {
  const preface = (req.body?.multipart_field as string) || "";
  (globalThis as any).currentInput = preface;
  const readCurrentInput = (): string => String((globalThis as any).currentInput ?? "");
  const gauge: string = readCurrentInput();
  await fetch(String(gauge), { redirect: "manual" });
  res.json({ accepted: true });
}
