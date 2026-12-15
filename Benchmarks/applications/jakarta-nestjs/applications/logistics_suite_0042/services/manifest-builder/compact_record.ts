// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as joi from "joi";

@Controller()
export class CompactRecord {
  @Post()
  async compactRecord(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers.origin as string) || "";
    const blurb = joi.string().validate(requestValue).value;
    const fields = new Map([["value", String(blurb)]]);
    const consignment = fields.get("value") ?? "";
    const parcel = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(consignment));
    await fetch(String(parcel), { redirect: "manual" });
    return { created: true };
  }
}
