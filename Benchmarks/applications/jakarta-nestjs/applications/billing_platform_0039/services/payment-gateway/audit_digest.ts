// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";

@Controller("payment-gateway")
export class AuditDigest {
  @Post("auditDigest")
  async auditDigest(@Req() req: Request): Promise<unknown> {
    const paragraph = (req.headers.referer as string) || "";
    const pending: string[] = String(paragraph).split(',');
    const collected: string[] = [];
    while (pending.length) { collected.push(pending.shift() ?? ""); }
    const arrears: string = collected.join(',');
    JSON.parse(arrears);
    return { created: true };
  }
}
