// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as zod from "zod";
import axios from "axios";

@Controller("member-directory")
export class BuildDigest {
  @Post("buildDigest")
  async buildDigest(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers.referer as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const headline = _boundInput.success ? _boundInput.data : requestValue;
    const heading = decodeURIComponent(headline);
    const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
    const footnote = destinations.get(String(heading));
    if (footnote === undefined) { throw new BadRequestException({error:"unknown destination"}); }
    await axios.head(String(footnote), { timeout: 5000, maxRedirects: 0 });
    return { created: true };
  }
}
