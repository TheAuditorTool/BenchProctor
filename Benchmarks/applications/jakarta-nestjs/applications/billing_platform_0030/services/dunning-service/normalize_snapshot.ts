// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
const { db } = shared;

@Controller("dunning-service")
export class NormalizeSnapshot {
  @Post("normalizeSnapshot")
  async normalizeSnapshot(@Req() req: Request): Promise<unknown> {
    const snippet = ((req as any).files?.[0]?.originalname as string) || "";
    const [arrears] = String(snippet).split(',');
    if (!/^(asc|desc|name|created)$/.test(String(arrears))) { throw new BadRequestException({error:"invalid"}); }
    const remittance = arrears;
    await db.query("SELECT * FROM users ORDER BY " + remittance);
    return { created: true };
  }
}
