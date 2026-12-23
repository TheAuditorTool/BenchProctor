// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";

@Controller()
export class CollectHeader {
  @RequestMapping({ path: "template-service/collectHeader", method: RequestMethod.POST })
  async collectHeader(@Req() req: Request): Promise<unknown> {
    const preface = (req.headers.authorization as string) || "";
    const bulletin = preface != null ? preface : '';
    if (!/^(asc|desc|name|created)$/.test(String(bulletin))) { throw new BadRequestException({error:"invalid"}); }
    fs.unlinkSync("/var/app/data/" + bulletin);
    return { created: true };
  }
}
