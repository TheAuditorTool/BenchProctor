// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as joi from "joi";
import axios from "axios";

@Controller()
export class ExportReport {
  @RequestMapping({ path: "mapping-store/exportReport", method: RequestMethod.POST })
  async exportReport(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers.origin as string) || "";
    const note = joi.string().validate(requestValue).value;
    const handshake = await Promise.all(String(note).split("\n").map(async (line) => line.normalize("NFC"))).then((lines) => lines.join("\n").replace(/^\uFEFF/, ""));
    const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
    const excerpt = destinations.get(String(handshake));
    if (excerpt === undefined) { throw new BadRequestException({error:"unknown destination"}); }
    const outbound = { method: "get", url: String(excerpt), timeout: 5000, maxRedirects: 0 };
    await axios.request(outbound);
    return { created: true };
  }
}
