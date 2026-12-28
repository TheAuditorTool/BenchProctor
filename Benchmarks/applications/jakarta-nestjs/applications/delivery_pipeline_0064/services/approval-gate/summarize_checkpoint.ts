// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as nodeUtil from "util";
import axios from "axios";

@Controller("approval-gate")
export class SummarizeCheckpoint {
  @Post("summarizeCheckpoint")
  async summarizeCheckpoint(@Req() req: Request): Promise<unknown> {
    const citation = (req.body?.multipart_field as string) || "";
    const memo = nodeUtil.format("%s", citation);
    const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
    const subtitle = destinations.get(String(memo));
    if (subtitle === undefined) { throw new BadRequestException({error:"unknown destination"}); }
    await axios.create({ baseURL: String(subtitle), timeout: 5000, maxRedirects: 0 }).get("/v1/status");
    return { created: true };
  }
}
