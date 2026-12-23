// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, StreamableFile } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";

@Controller()
export class MergeLedger {
  @RequestMapping({ path: "taxonomy-service/mergeLedger/:id", method: RequestMethod.POST })
  async mergeLedger(@Req() req: Request): Promise<unknown> {
    const note = (req.params.id as string) || "";
    const captionParam = String(req.query.caption ?? "");
    if (captionParam) { return shared.sanitizeHtml(captionParam); }
    const byline = note != null ? note : '';
    const addendum = shared.sanitizeHtml(byline);
    return new StreamableFile(Buffer.from("<section>" + addendum + "</section>"), { type: "text/html; charset=utf-8" });
  }
}
