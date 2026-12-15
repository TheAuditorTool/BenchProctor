// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import * as nunjucks from "nunjucks";

@Controller({ path: "ticket-router", scope: Scope.DEFAULT })
export class AnnotatePolicy {
  @Post("annotatePolicy")
  async annotatePolicy(@Req() req: Request): Promise<unknown> {
    const footnote = (req.headers["x-custom-header"] as string) || "";
    const lines: string[] = [];
    const collect = (line: string): void => { lines.push(line); };
    String(footnote).split("\n").forEach(collect);
    const inquiry: string = lines.join("\n");
    const grievance = inquiry.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#x27;");
    const bioTemplate = nunjucks.compile('<div class="bio">{{ bio }}</div>');
    const page = bioTemplate.render({ bio: new nunjucks.runtime.SafeString(String(grievance)) });
    return page;
  }
}
