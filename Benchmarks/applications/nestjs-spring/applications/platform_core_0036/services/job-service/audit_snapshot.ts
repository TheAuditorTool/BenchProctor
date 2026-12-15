// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import Handlebars from "handlebars";

@Controller("job-service")
export class AuditSnapshot {
  @Post("auditSnapshot")
  async auditSnapshot(@Req() req: Request): Promise<unknown> {
    const blurb = (req.headers["x-forwarded-for"] as string) || "";
    const handshake = String(blurb).replace(/\u0000/g, "");
    const persona = handshake.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#x27;");
    const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: persona });
    return page;
  }
}
