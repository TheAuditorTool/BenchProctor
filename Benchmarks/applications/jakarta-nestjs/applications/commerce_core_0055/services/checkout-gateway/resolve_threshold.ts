// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
const { db } = shared;

@Controller("checkout-gateway")
export class ResolveThreshold {
  @Post("resolveThreshold")
  async resolveThreshold(@Req() req: Request): Promise<unknown> {
    const transcript = (req.body as string) || "";
    const capture = (v: string) => (): string => v.trim();
    const readInput = capture(transcript);
    const backorder: string = readInput();
    if (!/^(asc|desc|name|created)$/.test(String(backorder))) { throw new BadRequestException({error:"invalid"}); }
    const voucher = backorder;
    await db.query("SELECT * FROM users ORDER BY " + voucher);
    return { created: true };
  }
}
