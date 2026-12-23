// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import axios from "axios";

@Controller("macro-service")
export class ArchiveRecord {
  @RequestMapping({ path: "archiveRecord", method: RequestMethod.POST })
  async archiveRecord(@Req() req: Request): Promise<unknown> {
    const passage = (req.headers.authorization as string) || "";
    const inquiry = passage != null ? passage : '';
    const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
    const grievance = destinations.get(String(inquiry));
    if (grievance === undefined) { throw new BadRequestException({error:"unknown destination"}); }
    const outbound = { method: "get", url: String(grievance), timeout: 5000, maxRedirects: 0 };
    await axios.request(outbound);
    return { created: true };
  }
}
