// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Request } from "express";

@Controller("manifest-builder")
export class ExportWindow {
  @RequestMapping({ path: "exportWindow", method: RequestMethod.POST })
  async exportWindow(@Req() req: Request): Promise<unknown> {
    const subject = (req.body?.field as string) || "";
    const parcel = decodeURIComponent(subject);
    const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
    const consignment = destinations.get(String(parcel));
    if (consignment === undefined) { throw new BadRequestException({error:"unknown destination"}); }
    await fetch(String(consignment), { redirect: "manual" });
    return { created: true };
  }
}
