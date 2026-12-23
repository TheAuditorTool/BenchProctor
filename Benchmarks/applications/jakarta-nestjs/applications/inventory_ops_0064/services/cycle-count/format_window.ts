// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";

@Controller()
export class FormatWindow {
  @RequestMapping({ path: "cycle-count/formatWindow", method: RequestMethod.POST })
  async formatWindow(@Req() req: Request): Promise<unknown> {
    const caption = (req.query.id as string) || "";
    const restock = (/^([\s\S]*)$/.exec(String(caption)) as RegExpExecArray)[1];
    if (!/^(asc|desc|name|created)$/.test(String(restock))) { throw new BadRequestException({error:"invalid"}); }
    const fileContent = fs.readFileSync("/var/app/data/" + restock, "utf8");
    return fileContent;
  }
}
