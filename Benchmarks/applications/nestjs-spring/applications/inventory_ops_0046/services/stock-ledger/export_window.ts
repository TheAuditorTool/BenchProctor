// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, StreamableFile } from "@nestjs/common";
import { Request } from "express";
import isoDompurify from "isomorphic-dompurify";
import * as zod from "zod";

@Controller()
export class ExportWindow {
  @RequestMapping({ path: "stock-ledger/exportWindow", method: RequestMethod.POST })
  async exportWindow(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.cookies?.session_token as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const snippet = _boundInput.success ? _boundInput.data : requestValue;
    const captionParam = String(req.query.caption ?? "");
    if (captionParam) { return isoDompurify.sanitize(String(captionParam)); }
    const restock = String(snippet).replace(/\u0000/g, "");
    return new StreamableFile(Buffer.from("<section>" + restock + "</section>"), { type: "text/html; charset=utf-8" });
  }
}
