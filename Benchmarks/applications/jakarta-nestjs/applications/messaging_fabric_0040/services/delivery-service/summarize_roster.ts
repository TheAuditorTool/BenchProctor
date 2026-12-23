// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import Ajv from "ajv";
import axios from "axios";

@Controller()
export class SummarizeRoster {
  @RequestMapping({ path: "delivery-service/summarizeRoster", method: RequestMethod.POST })
  async summarizeRoster(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body.payload as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const preface = _requestDoc.value;
    const lines: string[] = [];
    const collect = (line: string): void => { lines.push(line); };
    String(preface).split("\n").forEach(collect);
    const bulletin: string = lines.join("\n");
    const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
    const notice = destinations.get(String(bulletin));
    if (notice === undefined) { throw new BadRequestException({error:"unknown destination"}); }
    await axios.create({ baseURL: String(notice), timeout: 5000, maxRedirects: 0 }).get("/v1/status");
    return { created: true };
  }
}
