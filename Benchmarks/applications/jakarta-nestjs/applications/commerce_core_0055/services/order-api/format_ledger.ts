// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as joi from "joi";
import axios from "axios";

@Controller()
export class FormatLedger {
  @Post()
  async formatLedger(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers.origin as string) || "";
    const transcript = joi.string().validate(requestValue).value;
    const fields = new Map([["value", String(transcript)]]);
    const backorder = fields.get("value") ?? "";
    const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
    const voucher = destinations.get(String(backorder));
    if (voucher === undefined) { throw new BadRequestException({error:"unknown destination"}); }
    await axios.post(String(voucher), { event: "report.ready" }, { timeout: 5000, maxRedirects: 0 });
    return { created: true };
  }
}
