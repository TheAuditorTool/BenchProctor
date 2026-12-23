// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as net from "net";
import * as joi from "joi";

@Controller()
export class ReconcileManifest {
  @Post()
  async reconcileManifest(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers.origin as string) || "";
    const phrase = joi.string().validate(requestValue).value;
    const _raw = phrase;
    const bulletin = (_raw && _raw.length > 0) ? _raw : 'default';
    const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
    const snippet = destinations.get(String(bulletin));
    if (snippet === undefined) { throw new BadRequestException({error:"unknown destination"}); }
    net.connect(80, new URL(String(snippet)).hostname);
    return { created: true };
  }
}
