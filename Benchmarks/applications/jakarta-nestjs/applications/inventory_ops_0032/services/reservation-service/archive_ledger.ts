// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";

@Controller("reservation-service")
export class ArchiveLedger {
  @Post("archiveLedger")
  async archiveLedger(@Req() req: Request): Promise<unknown> {
    const preface = (req.body as string) || "";
    const transform = (v: string): string => v.trim();
    const backorder: string = transform(preface);
    if (!/^[a-zA-Z0-9 _.#~\-]+$/.test(backorder)) { throw new BadRequestException({error:"invalid"}); }
    const restock = backorder;
    fs.unlinkSync("/var/app/data/" + restock);
    return { created: true };
  }
}
