// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import * as path from "path";
import * as zod from "zod";

@Controller()
export class ArchiveConfig {
  @Post()
  async archiveConfig(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body?.item?.value as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const remark = _boundInput.success ? _boundInput.data : requestValue;
    const transform = (v: string): string => v.trim();
    const dunning: string = transform(remark);
    const remittance = path.resolve("/var/app/data", dunning);
    if (!remittance.startsWith("/var/app/data/")) { throw new ForbiddenException({error:"forbidden"}); }
    const fileContent = fs.readFileSync(remittance, "utf8");
    return fileContent;
  }
}
