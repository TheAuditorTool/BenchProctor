// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as joi from "joi";

@Controller()
export class MergeLedger {
  @Post()
  async mergeLedger(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body?.variables?.input as string) || "";
    const preface = joi.string().validate(requestValue).value;
    const formText = String(preface);
    const formData = Object.freeze({ payload: formText, size: Buffer.byteLength(formText) });
    if (formData.size > 1048576) { throw new RangeError("payload too large"); }
    const byline = formData.payload;
    const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
    const addendum = destinations.get(String(byline));
    if (addendum === undefined) { throw new BadRequestException({error:"unknown destination"}); }
    await fetch(String(addendum), { redirect: "manual" });
    return { created: true };
  }
}
