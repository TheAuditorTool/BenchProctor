// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import * as nodeUtil from "util";

@Controller()
export class ExportSchedule {
  @RequestMapping({ path: "taxonomy-service/exportSchedule", method: RequestMethod.POST })
  async exportSchedule(@Req() req: Request): Promise<unknown> {
    const note = (req.headers.authorization as string) || "";
    const byline = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", note);
    if (!/^(asc|desc|name|created)$/.test(String(byline))) { throw new BadRequestException({error:"invalid"}); }
    fs.unlinkSync("/var/app/data/" + byline);
    return { created: true };
  }
}
