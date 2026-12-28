// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as joi from "joi";

@Controller()
export class CollectRecord {
  @Post()
  async collectRecord(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers.origin as string) || "";
    const passage = joi.string().validate(requestValue).value;
    const parts: string[] = [];
    for (const token of String(passage).split(',')) { if (token !== '') { parts.push(token); } }
    const persona: string = parts.join(',');
    const handshake = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(persona));
    await fetch(String(handshake), { redirect: "manual" });
    return { created: true };
  }
}
