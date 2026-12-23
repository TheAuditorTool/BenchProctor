// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import axios from "axios";

@Controller()
export class LoadCheckpoint {
  @RequestMapping({ path: "changelog-builder/loadCheckpoint", method: RequestMethod.POST })
  async loadCheckpoint(@Req() req: Request): Promise<unknown> {
    const paragraph = (req.body.multipart_field as string) || "";
    const options = Object.assign({ value: "", mode: "plain" }, { value: String(paragraph) });
    const tagline = options.value;
    const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
    const wording = destinations.get(String(tagline));
    if (wording === undefined) { throw new BadRequestException({error:"unknown destination"}); }
    const outbound = { method: "get", url: String(wording), timeout: 5000, maxRedirects: 0 };
    await axios.request(outbound);
    return { created: true };
  }
}
