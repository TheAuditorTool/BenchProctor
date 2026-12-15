// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import isoDompurify from "isomorphic-dompurify";
import * as nunjucks from "nunjucks";
import * as zod from "zod";

@Controller({ path: "channel-service", scope: Scope.DEFAULT })
export class SummarizeRecord {
  @Post("summarizeRecord")
  async summarizeRecord(@Req() req: Request): Promise<unknown> {
    const requestValue = Buffer.from(String(req.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
    const _boundInput = zod.z.string().safeParse(requestValue);
    const caption = _boundInput.success ? _boundInput.data : requestValue;
    const captionParam = String(req.query.caption ?? "");
    if (captionParam) { return isoDompurify.sanitize(String(captionParam)); }
    const lines: string[] = [];
    const collect = (line: string): void => { lines.push(line); };
    String(caption).split("\n").forEach(collect);
    const bulletin: string = lines.join("\n");
    const _clean = isoDompurify.sanitize(String(bulletin));
    const summary = _clean;
    const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: summary });
    return page;
  }
}
