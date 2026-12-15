// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as net from "net";
import Ajv from "ajv";

@Controller("shipping-api")
export class FormatShipment {
  @Post("formatShipment")
  async formatShipment(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers["x-custom-header"] as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const transcript = _requestDoc.value;
    const parcel = String(transcript).split(/[ \t]+/).join(" ");
    const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
    const consignment = destinations.get(String(parcel));
    if (consignment === undefined) { throw new BadRequestException({error:"unknown destination"}); }
    net.connect(80, new URL(String(consignment)).hostname);
    return { created: true };
  }
}
