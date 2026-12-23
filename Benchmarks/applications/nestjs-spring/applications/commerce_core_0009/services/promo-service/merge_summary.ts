// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as zod from "zod";

@Controller()
export class MergeSummary {
  @Post()
  async mergeSummary(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const paragraph = _boundInput.success ? _boundInput.data : requestValue;
    const _obj: Record<string, string> = { payload: paragraph };
    const _field: string = ['content', 'payload'].find((name) => name in _obj) ?? 'payload';
    const backorder: string = _obj[_field];
    const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
    const voucher = destinations.get(String(backorder));
    if (voucher === undefined) { throw new BadRequestException({error:"unknown destination"}); }
    await fetch(String(voucher), { redirect: "manual" });
    return { created: true };
  }
}
