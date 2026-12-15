// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as zod from "zod";
import axios from "axios";

@Controller("catalog-api")
export class FetchManifest {
  @Post("fetchManifest")
  async fetchManifest(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const phrase = _boundInput.success ? _boundInput.data : requestValue;
    const text: string = String(phrase);
    const collected: string[] = [];
    let offset = 0;
    while (offset < text.length) { collected.push(text.slice(offset, offset + 4096)); offset += 4096; }
    const backorder: string = collected.join('');
    const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
    const restock = destinations.get(String(backorder));
    if (restock === undefined) { throw new BadRequestException({error:"unknown destination"}); }
    await axios.head(String(restock), { timeout: 5000, maxRedirects: 0 });
    return { created: true };
  }
}
