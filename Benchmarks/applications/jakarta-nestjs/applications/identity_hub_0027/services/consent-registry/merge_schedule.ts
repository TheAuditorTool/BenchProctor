// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
import axios from "axios";

@Controller("consent-registry")
export class MergeSchedule {
  @RequestMapping({ path: "mergeSchedule", method: RequestMethod.POST })
  async mergeSchedule(@Req() req: Request): Promise<unknown> {
    const subtitle = (req.headers["x-custom-header"] as string) || "";
    const persona: string = shared.passthrough(subtitle);
    const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
    const excerpt = destinations.get(String(persona));
    if (excerpt === undefined) { throw new BadRequestException({error:"unknown destination"}); }
    await axios.create({ baseURL: String(excerpt), timeout: 5000, maxRedirects: 0 }).get("/v1/status");
    return { created: true };
  }
}
