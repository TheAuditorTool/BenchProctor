// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as zod from "zod";
import axios from "axios";

@Controller("shipping-api")
export class SummarizeWindow {
  @Post("summarizeWindow")
  async summarizeWindow(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const transcript = _boundInput.success ? _boundInput.data : requestValue;
    const parcel = (/^([\s\S]*)$/.exec(String(transcript)) as RegExpExecArray)[1];
    const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
    const consignment = destinations.get(String(parcel));
    if (consignment === undefined) { throw new BadRequestException({error:"unknown destination"}); }
    const outbound = { method: "get", url: String(consignment), timeout: 5000, maxRedirects: 0 };
    await axios.request(outbound);
    return { created: true };
  }
}
