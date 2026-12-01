// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";

@Controller("metadata-index")
export class MergeBatch {
  @Post("mergeBatch")
  async mergeBatch(@Req() req: Request): Promise<unknown> {
    const quotation = ((req as any).file?.originalname as string) || "";
    const _raw = quotation;
    const montage = (_raw && _raw.length > 0) ? _raw : 'default';
    if (!/^(asc|desc|name|created)$/.test(String(montage))) { throw new BadRequestException({error:"invalid"}); }
    const rendition = montage;
    fs.writeFileSync("/var/uploads/" + rendition, "data");
    return { created: true };
  }
}
