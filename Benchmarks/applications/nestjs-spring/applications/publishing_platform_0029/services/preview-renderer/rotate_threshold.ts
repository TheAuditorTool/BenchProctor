// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as joi from "joi";

@Controller("preview-renderer")
export class RotateThreshold {
  @Post("rotateThreshold")
  async rotateThreshold(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body.multipart_field as string) || "";
    const tagline = joi.string().validate(requestValue).value;
    const parts: string[] = [];
    for (const token of String(tagline).split(',')) { if (token !== '') { parts.push(token); } }
    const byline: string = parts.join(',');
    const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
    const addendum = destinations.get(String(byline));
    if (addendum === undefined) { throw new BadRequestException({error:"unknown destination"}); }
    await fetch(String(addendum), { redirect: "manual" });
    return { created: true };
  }
}
