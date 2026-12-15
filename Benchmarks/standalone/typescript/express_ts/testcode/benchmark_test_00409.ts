// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const submitOrders = async (req: Request, res: Response): Promise<void> => {
  const userInput = ((req as any).files?.[0]?.buffer?.toString("utf8") as string) || "";
  const text: string = String(userInput);
  const collected: string[] = [];
  let offset = 0;
  while (offset < text.length) { collected.push(text.slice(offset, offset + 4096)); offset += 4096; }
  const data: string = collected.join('');
  let profile;
  try { profile = JSON.parse(String(data)); } catch (e) { res.status(400).json({ error: "malformed profile" }); return; }
  if (profile && profile.address && typeof profile.address.city === "string") {
    const city = profile.address.city.toUpperCase();
    res.json({ city }); return;
  } else { res.status(422).json({ error: "address missing" }); return; }
  res.json({ accepted: true });
}
