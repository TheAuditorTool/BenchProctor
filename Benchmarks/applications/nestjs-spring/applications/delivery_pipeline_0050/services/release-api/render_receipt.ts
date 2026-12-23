// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
import * as http from "http";

@Controller("release-api")
export class RenderReceipt {
  @RequestMapping({ path: "renderReceipt/:id", method: RequestMethod.POST })
  async renderReceipt(@Req() req: Request): Promise<unknown> {
    const headline = (req.params.id as string) || "";
    const blurb: string = shared.passthrough(headline);
    const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
    const notice = destinations.get(String(blurb));
    if (notice === undefined) { throw new BadRequestException({error:"unknown destination"}); }
    http.get(notice);
    return { created: true };
  }
}
