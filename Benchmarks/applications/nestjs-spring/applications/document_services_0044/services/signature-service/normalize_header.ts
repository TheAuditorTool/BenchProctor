// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as nodeSerialize from "node-serialize";
import * as zod from "zod";

@Controller()
export class NormalizeHeader {
  @Post()
  async normalizeHeader(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers["x-forwarded-for"] as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const phrase = _boundInput.success ? _boundInput.data : requestValue;
    const chunks: string[] = [];
    chunks.push(String(phrase));
    const dossier = chunks.join("");
    nodeSerialize.unserialize(dossier);
    return { created: true };
  }
}
