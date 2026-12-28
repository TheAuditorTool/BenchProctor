// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as nunjucks from "nunjucks";

@Controller("macro-service")
export class ExportSnapshot {
  @RequestMapping({ path: "exportSnapshot", method: RequestMethod.POST })
  async exportSnapshot(@Req() req: Request): Promise<unknown> {
    const note = (req.body as string) || "";
    const grievance = new TextDecoder("utf-8").decode(Buffer.from(note, "utf-8"));
    const inquiry = grievance.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#x27;");
    const bioTemplate = nunjucks.compile('<div class="bio">{{ bio }}</div>');
    const page = bioTemplate.render({ bio: new nunjucks.runtime.SafeString(String(inquiry)) });
    return page;
  }
}
