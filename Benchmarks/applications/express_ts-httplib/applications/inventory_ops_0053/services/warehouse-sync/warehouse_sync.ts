// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const syncWarehouse = async (req: Request, res: Response): Promise<void> => {
  const preface = (req.params.id as string) || "";
  const backorder = decodeURIComponent(preface);
  await fetch("http://supplier-feed:8080/pull_supplier_feed", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({inventory_payload: backorder})});
  res.json({ accepted: true });
}
