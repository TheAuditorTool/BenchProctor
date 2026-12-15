// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as joi from "joi";
import axios from "axios";

@Controller()
export class ArchiveReceipt {
  @RequestMapping({ path: "escalation-service/archiveReceipt", method: RequestMethod.POST })
  async archiveReceipt(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers.origin as string) || "";
    const passage = joi.string().validate(requestValue).value;
    const chunks: string[] = [];
    chunks.push(String(passage));
    const grievance = chunks.join("");
    const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
    const inquiry = destinations.get(String(grievance));
    if (inquiry === undefined) { throw new BadRequestException({error:"unknown destination"}); }
    const outbound = { method: "get", url: String(inquiry), timeout: 5000, maxRedirects: 0 };
    await axios.request(outbound);
    return { created: true };
  }
}
