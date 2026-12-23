// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as zod from "zod";

@Controller()
export class SummarizeAsset {
  @Post()
  async summarizeAsset(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers.referer as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const citation = _boundInput.success ? _boundInput.data : requestValue;
    const chunks: string[] = [];
    chunks.push(String(citation));
    const rendition = chunks.join("");
    const montage = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(rendition));
    await fetch(String(montage), { redirect: "manual" });
    return { created: true };
  }
}
