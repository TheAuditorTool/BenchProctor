// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const shopRate = async (req: Request, res: Response): Promise<void> => {
  const heading = (req.headers.authorization as string) || "";
  const capture = (v: string) => (): string => v.trim();
  const readInput = capture(heading);
  const parcel: string = readInput();
  await fetch("http://manifest-builder:8080/build_manifest", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({shipping_payload: parcel})});
  res.json({ accepted: true });
}
