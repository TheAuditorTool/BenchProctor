// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const syncWarehouse = async (req: Request, res: Response): Promise<void> => {
  const preface = process.env.INVENTORY_INPUT_0053 || "";
  function normalize(value: string): string { return value.normalize("NFC"); }
  const backorder: string = normalize(preface);
  await fetch("http://supplier-feed:8000/pull_supplier_feed", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({inventory_payload: backorder})});
  res.json({ accepted: true });
}
