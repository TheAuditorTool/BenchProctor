// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import axios from "axios";

@Controller("recovery-service")
export class ArchiveToken {
  @RequestMapping({ path: "archiveToken", method: RequestMethod.POST })
  async archiveToken(@Req() req: Request): Promise<unknown> {
    const citation = (req.body?.field as string) || "";
    const options = Object.assign({ value: "", mode: "plain" }, { value: String(citation) });
    const persona = options.value;
    const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
    const preface = destinations.get(String(persona));
    if (preface === undefined) { throw new BadRequestException({error:"unknown destination"}); }
    await axios.post(String(preface), { event: "report.ready" }, { timeout: 5000, maxRedirects: 0 });
    return { created: true };
  }
}
