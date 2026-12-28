// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import * as nunjucks from "nunjucks";

@Controller({ path: "ledger-sync", scope: Scope.DEFAULT })
export class NormalizeRoster {
  @Post("normalizeRoster")
  async normalizeRoster(@Req() req: Request): Promise<unknown> {
    const wording = (req.body.payload as string) || "";
    const lines: string[] = [];
    const collect = (line: string): void => { lines.push(line); };
    String(wording).split("\n").forEach(collect);
    const remittance: string = lines.join("\n");
    const bioTemplate = nunjucks.compile('<div class="bio">{{ bio }}</div>');
    const page = bioTemplate.render({ bio: new nunjucks.runtime.SafeString(String(remittance)) });
    return page;
  }
}
