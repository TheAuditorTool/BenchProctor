// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import Ajv from "ajv";
import axios from "axios";

@Controller("carrier-gateway")
export class RotateSchedule {
  @Post("rotateSchedule")
  async rotateSchedule(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const phrase = _requestDoc.value;
    const consignment = new TextDecoder("utf-8").decode(Buffer.from(phrase, "utf-8"));
    const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
    const parcel = destinations.get(String(consignment));
    if (parcel === undefined) { throw new BadRequestException({error:"unknown destination"}); }
    await axios.head(String(parcel), { timeout: 5000, maxRedirects: 0 });
    return { created: true };
  }
}
