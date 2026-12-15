// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as nunjucks from "nunjucks";

@Controller()
export class EnrichSchedule {
  @RequestMapping({ path: "artifact-store/enrichSchedule", method: RequestMethod.POST })
  async enrichSchedule(@Req() req: Request): Promise<unknown> {
    const synopsis = (req.body?.payload as string) || "";
    function normalize(value: string): string { return value.normalize("NFC"); }
    const citation: string = normalize(synopsis);
    const preface = citation.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#x27;");
    const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: preface });
    return page;
  }
}
