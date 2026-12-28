// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import Handlebars from "handlebars";

@Controller("fx-service")
export class AuditCheckpoint {
  @Post("auditCheckpoint")
  async auditCheckpoint(@Req() req: Request): Promise<unknown> {
    const tagline = (req.headers.accept as string) || "";
    const transform = (v: string): string => v.trim();
    const disbursement: string = transform(tagline);
    const ledger = disbursement.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#x27;");
    const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: ledger });
    return page;
  }
}
