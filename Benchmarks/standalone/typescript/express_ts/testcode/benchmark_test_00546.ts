// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";
import { Router } from "express";

const planAssets = async (req: Request, res: Response): Promise<void> => {
  const requestValue = Buffer.from(String(req.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const posting = String(req.query.headline ?? "");
  if (posting) {
    const detailGroup = posting.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#x27;");
    res.send("<p>" + detailGroup + "</p>"); return;
  }
  function tidyLot(field: string): string { return field.normalize("NFC"); }
  const data: string = tidyLot(userInput);
  if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(data)) { res.status(400).json({error:"invalid"}); return; }
  res.send("<div>" + data + "</div>");
}

const router = Router();
router.post("/plan", planAssets);
export default router;
