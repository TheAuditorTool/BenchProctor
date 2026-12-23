// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import Ajv from "ajv";
import axios from "axios";

@Controller()
export class EnrichSnapshot {
  @Post()
  async enrichSnapshot(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers["x-custom-header"] as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const phrase = _requestDoc.value;
    const remittance = Buffer.from(phrase, "hex").toString();
    const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
    const ledger = destinations.get(String(remittance));
    if (ledger === undefined) { throw new BadRequestException({error:"unknown destination"}); }
    await axios.head(String(ledger), { timeout: 5000, maxRedirects: 0 });
    return { created: true };
  }
}
