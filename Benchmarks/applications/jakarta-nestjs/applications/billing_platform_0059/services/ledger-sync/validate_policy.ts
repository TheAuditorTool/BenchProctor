// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import * as nodeUtil from "util";
import * as nodeSerialize from "node-serialize";
import * as zod from "zod";

@Controller({ path: "ledger-sync", scope: Scope.DEFAULT })
export class ValidatePolicy {
  @Post("validatePolicy")
  async validatePolicy(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers["x-forwarded-for"] as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const wording = _boundInput.success ? _boundInput.data : requestValue;
    const remittance = nodeUtil.format("%s", wording);
    const _record = JSON.parse(remittance);
    nodeSerialize.serialize(_record);
    return { created: true };
  }
}
