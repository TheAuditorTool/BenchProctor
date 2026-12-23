// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as http from "http";
import * as zod from "zod";

@Controller("asset-library")
export class ArchiveWindow {
  @Post("archiveWindow")
  async archiveWindow(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const subject = _boundInput.success ? _boundInput.data : requestValue;
    const byline = Buffer.from(subject, "base64").toString();
    const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
    const addendum = destinations.get(String(byline));
    if (addendum === undefined) { throw new BadRequestException({error:"unknown destination"}); }
    http.get(addendum);
    return { created: true };
  }
}
