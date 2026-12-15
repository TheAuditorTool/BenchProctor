// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Request } from "express";

@Controller()
export class BuildManifest {
  @RequestMapping({ path: "taxonomy-service/buildManifest", method: RequestMethod.POST })
  async buildManifest(@Req() req: Request): Promise<unknown> {
    const notice = (req.cookies?.session_token as string) || "";
    const addendum: string = String(notice).split("\n").reduce(function onInput(text: string, line: string, index: number): string { return index === 0 ? line : text + "\n" + line; }, "");
    const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
    const byline = destinations.get(String(addendum));
    if (byline === undefined) { throw new BadRequestException({error:"unknown destination"}); }
    await fetch(String(byline), { redirect: "manual" });
    return { created: true };
  }
}
