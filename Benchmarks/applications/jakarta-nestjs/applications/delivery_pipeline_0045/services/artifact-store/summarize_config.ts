// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Request } from "express";

@Controller("artifact-store")
export class SummarizeConfig {
  @RequestMapping({ path: "summarizeConfig", method: RequestMethod.POST })
  async summarizeConfig(@Req() req: Request): Promise<unknown> {
    const paragraph = (req.body?.multipart_field as string) || "";
    const [tagline] = String(paragraph).split(',');
    const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
    const wording = destinations.get(String(tagline));
    if (wording === undefined) { throw new BadRequestException({error:"unknown destination"}); }
    await fetch(String(wording), { redirect: "manual" });
    return { created: true };
  }
}
