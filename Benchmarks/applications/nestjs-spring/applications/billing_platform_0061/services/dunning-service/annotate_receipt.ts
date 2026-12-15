// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as zod from "zod";

@Controller()
export class AnnotateReceipt {
  @Post()
  async annotateReceipt(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const footnote = _boundInput.success ? _boundInput.data : requestValue;
    const remittance = String(footnote).split(",").map((part) => part.trim()).join(",");
    const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
    const arrears = destinations.get(String(remittance));
    if (arrears === undefined) { throw new BadRequestException({error:"unknown destination"}); }
    await fetch(String(arrears), { redirect: "manual" });
    return { created: true };
  }
}
