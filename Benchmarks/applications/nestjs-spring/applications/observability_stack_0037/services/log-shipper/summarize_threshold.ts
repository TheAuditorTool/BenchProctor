// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as nunjucks from "nunjucks";

@Controller("log-shipper")
export class SummarizeThreshold {
  @RequestMapping({ path: "summarizeThreshold", method: RequestMethod.POST })
  async summarizeThreshold(@Req() req: Request): Promise<unknown> {
    const snippet = (req.headers["x-custom-header"] as string) || "";
    const lines: string[] = [];
    const collect = (line: string): void => { lines.push(line); };
    String(snippet).split("\n").forEach(collect);
    const gauge: string = lines.join("\n");
    if (!/^(asc|desc|name|created)$/.test(String(gauge))) { throw new BadRequestException({error:"invalid"}); }
    const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: gauge });
    return page;
  }
}
