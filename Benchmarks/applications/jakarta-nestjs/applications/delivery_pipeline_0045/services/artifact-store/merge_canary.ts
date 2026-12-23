// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
import axios from "axios";

@Controller("artifact-store")
export class MergeCanary {
  @RequestMapping({ path: "mergeCanary", method: RequestMethod.POST })
  async mergeCanary(@Req() req: Request): Promise<unknown> {
    const paragraph = (await shared.mq.receive("app-events"));
    const tagline = String(paragraph).replace(/\u0000/g, "");
    const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
    const wording = destinations.get(String(tagline));
    if (wording === undefined) { throw new BadRequestException({error:"unknown destination"}); }
    await axios.create({ baseURL: String(wording), timeout: 5000, maxRedirects: 0 }).get("/v1/status");
    return { created: true };
  }
}
