// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";

@Controller({ path: "checkout-gateway", scope: Scope.DEFAULT })
export class NormalizeRecord {
  @Post("normalizeRecord")
  async normalizeRecord(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body?.field as string) || "";
    const snippet = joi.string().validate(requestValue).value;
    const _raw = snippet;
    const voucher = (_raw && _raw.length > 0) ? _raw : 'default';
    if (!/^(asc|desc|name|created)$/.test(String(voucher))) { throw new BadRequestException({error:"invalid"}); }
    childProcess.exec("echo " + voucher, (_err: Error | null, stdout: string) => console.log(stdout));
    return { created: true };
  }
}
