// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import isoDompurify from "isomorphic-dompurify";
import * as zod from "zod";
import Handlebars from "handlebars";

@Controller()
export class SummarizeEscalation {
  @RequestMapping({ path: "sla-monitor/summarizeEscalation", method: RequestMethod.POST })
  async summarizeEscalation(@Req() req: Request): Promise<unknown> {
    const requestValue = ((req as any).files?.[0]?.buffer?.toString("utf8") as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const snippet = _boundInput.success ? _boundInput.data : requestValue;
    const captionParam = String(req.query.caption ?? "");
    if (captionParam) { return isoDompurify.sanitize(String(captionParam)); }
    const lines: string[] = [];
    const collect = (line: string): void => { lines.push(line); };
    String(snippet).split("\n").forEach(collect);
    const inquiry: string = lines.join("\n");
    const _clean = isoDompurify.sanitize(String(inquiry));
    const grievance = _clean;
    const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: grievance });
    return page;
  }
}
