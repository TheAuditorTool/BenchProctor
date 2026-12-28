// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import * as zod from "zod";

@Controller("taxonomy-service")
export class ResolveBundle {
  @RequestMapping({ path: "resolveBundle", method: RequestMethod.POST })
  async resolveBundle(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body?.item?.value as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const transcript = _boundInput.success ? _boundInput.data : requestValue;
    const byline = [String(transcript), ""].filter((item) => item.length > 0)[0] ?? "";
    if (!/^(asc|desc|name|created)$/.test(String(byline))) { throw new BadRequestException({error:"invalid"}); }
    fs.copyFileSync("/var/app/data/" + byline, "/var/app/exports/latest-report.txt");
    return { created: true };
  }
}
