// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Request } from "express";

@Controller()
export class PublishSnapshot {
  @RequestMapping({ path: "watermark-service/publishSnapshot", method: RequestMethod.POST })
  async publishSnapshot(@Req() req: Request): Promise<unknown> {
    const memo = (req.body?.multipart_field as string) || "";
    function normalize(value: string): string { return value.normalize("NFC"); }
    const rendition: string = normalize(memo);
    const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
    const montage = destinations.get(String(rendition));
    if (montage === undefined) { throw new BadRequestException({error:"unknown destination"}); }
    await fetch(String(montage), { redirect: "manual" });
    return { created: true };
  }
}
