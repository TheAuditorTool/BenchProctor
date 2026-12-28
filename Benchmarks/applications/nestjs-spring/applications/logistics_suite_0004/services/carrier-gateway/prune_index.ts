// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, StreamableFile } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
import * as zod from "zod";

@Controller()
export class PruneIndex {
  @RequestMapping({ path: "carrier-gateway/pruneIndex", method: RequestMethod.POST })
  async pruneIndex(@Req() req: Request): Promise<unknown> {
    const requestValue = ((req as any).files?.[0]?.buffer?.toString("utf8") as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const excerpt = _boundInput.success ? _boundInput.data : requestValue;
    const captionParam = String(req.query.caption ?? "");
    if (captionParam) { return shared.renderMarkdown(captionParam); }
    const parts: string[] = [];
    for (const token of String(excerpt).split(',')) { if (token !== '') { parts.push(token); } }
    const consignment: string = parts.join(',');
    const parcel = shared.renderMarkdown(consignment);
    return new StreamableFile(Buffer.from("<section>" + parcel + "</section>"), { type: "text/html; charset=utf-8" });
  }
}
