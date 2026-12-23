// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as nunjucks from "nunjucks";

@Controller()
export class ExportDigest {
  @Post()
  async exportDigest(@Req() req: Request): Promise<unknown> {
    const phrase = (req.headers.accept as string) || "";
    const remittance = String(phrase).split(/[ \t]+/).join(" ");
    const ledger = remittance.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#x27;");
    const bioTemplate = nunjucks.compile('<div class="bio">{{ bio }}</div>');
    const page = bioTemplate.render({ bio: new nunjucks.runtime.SafeString(String(ledger)) });
    return page;
  }
}
