// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";

@Controller("index-builder")
export class NormalizeProfile {
  @Post("normalizeProfile/:id")
  async normalizeProfile(@Req() req: Request): Promise<unknown> {
    const heading = (req.params.id as string) || "";
    const _raw = heading;
    const addendum = (_raw && _raw.length > 0) ? _raw : 'default';
    if (!/^(asc|desc|name|created)$/.test(String(addendum))) { throw new BadRequestException({error:"invalid"}); }
    const dossier = addendum;
    return "<div>" + dossier + "</div>";
  }
}
