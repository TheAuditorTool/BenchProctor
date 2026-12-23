// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import Ajv from "ajv";
import axios from "axios";

@Controller()
export class RotateProfile {
  @Post()
  async rotateProfile(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.query.id as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const note = _requestDoc.value;
    const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
    const heading = destinations.get(String(note));
    if (heading === undefined) { throw new BadRequestException({error:"unknown destination"}); }
    await axios.create({ baseURL: String(heading), timeout: 5000, maxRedirects: 0 }).get("/v1/status");
    return { created: true };
  }
}
