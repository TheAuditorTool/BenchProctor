// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import * as nodeSerialize from "node-serialize";
import * as zod from "zod";

@Controller({ path: "payout-service", scope: Scope.DEFAULT })
export class PublishSnapshot {
  @Post("publishSnapshot/:id")
  async publishSnapshot(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.params.id as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const wording = _boundInput.success ? _boundInput.data : requestValue;
    const parts: string[] = [];
    for (const token of String(wording).split(',')) { if (token !== '') { parts.push(token); } }
    const ledger: string = parts.join(',');
    const _record = JSON.parse(ledger);
    nodeSerialize.serialize(_record);
    return { created: true };
  }
}
