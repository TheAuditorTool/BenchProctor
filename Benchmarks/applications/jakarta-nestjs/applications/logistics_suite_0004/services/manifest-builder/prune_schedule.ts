// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as zod from "zod";
import axios from "axios";

@Controller()
export class PruneSchedule {
  @Post()
  async pruneSchedule(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body?.item?.value as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const excerpt = _boundInput.success ? _boundInput.data : requestValue;
    const consignment = excerpt != null ? excerpt : '';
    const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
    const parcel = destinations.get(String(consignment));
    if (parcel === undefined) { throw new BadRequestException({error:"unknown destination"}); }
    await axios.create({ baseURL: String(parcel), timeout: 5000, maxRedirects: 0 }).get("/v1/status");
    return { created: true };
  }
}
