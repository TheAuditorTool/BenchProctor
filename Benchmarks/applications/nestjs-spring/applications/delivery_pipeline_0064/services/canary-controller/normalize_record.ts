// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as http from "http";
import * as zod from "zod";

@Controller()
export class NormalizeRecord {
  @Post()
  async normalizeRecord(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers.referer as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const citation = _boundInput.success ? _boundInput.data : requestValue;
    const memo: string = await new Promise<string>((resolve) => setImmediate(resolve, String(citation)));
    const subtitle = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(memo));
    http.get(subtitle);
    return { created: true };
  }
}
