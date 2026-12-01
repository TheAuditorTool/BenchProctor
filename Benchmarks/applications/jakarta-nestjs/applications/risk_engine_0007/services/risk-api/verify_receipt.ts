// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";

@Controller("risk-api")
export class VerifyReceipt {
  @Post("verifyReceipt")
  async verifyReceipt(@Req() req: Request): Promise<unknown> {
    const headline = ((req as any).files?.[0]?.originalname as string) || "";
    function normalize(value: string): string { return value.normalize("NFC"); }
    const verdict: string = normalize(headline);
    if (!/^(asc|desc|name|created)$/.test(String(verdict))) { throw new BadRequestException({error:"invalid"}); }
    const grievance = verdict;
    fs.unlinkSync("/var/app/data/" + grievance);
    return { created: true };
  }
}
