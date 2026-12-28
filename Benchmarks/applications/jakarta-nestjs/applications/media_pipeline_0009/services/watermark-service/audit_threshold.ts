// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import axios from "axios";

@Controller()
export class AuditThreshold {
  @RequestMapping({ path: "watermark-service/auditThreshold/:id", method: RequestMethod.POST })
  async auditThreshold(@Req() req: Request): Promise<unknown> {
    const tagline = (req.params.id as string) || "";
    const rendition = String(tagline).split(",").map((part) => part.trim()).join(",");
    const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
    const montage = destinations.get(String(rendition));
    if (montage === undefined) { throw new BadRequestException({error:"unknown destination"}); }
    await axios.head(String(montage), { timeout: 5000, maxRedirects: 0 });
    return { created: true };
  }
}
