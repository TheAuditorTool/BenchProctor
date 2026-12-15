// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import Ajv from "ajv";
import axios from "axios";

@Controller("order-history")
export class LoadRecord {
  @RequestMapping({ path: "loadRecord", method: RequestMethod.POST })
  async loadRecord(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const transcript = _requestDoc.value;
    const _input = String(transcript);
    let voucher;
    switch (_input.startsWith('{') ? 'json' : 'text') {
      case 'json': voucher = _input.normalize('NFC'); break;
      default: voucher = _input; break;
    }
    const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
    const backorder = destinations.get(String(voucher));
    if (backorder === undefined) { throw new BadRequestException({error:"unknown destination"}); }
    await axios.head(String(backorder), { timeout: 5000, maxRedirects: 0 });
    return { created: true };
  }
}
