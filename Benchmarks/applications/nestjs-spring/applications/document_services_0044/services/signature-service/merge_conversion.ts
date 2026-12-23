// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as nodeSerialize from "node-serialize";
import * as zod from "zod";

@Controller()
export class MergeConversion {
  @Post()
  async mergeConversion(@Req() req: Request): Promise<unknown> {
    const requestValue = ((req as any).files?.[0]?.buffer?.toString("utf8") as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const phrase = _boundInput.success ? _boundInput.data : requestValue;
    const transform = (v: string): string => v.trim();
    const dossier: string = transform(phrase);
    const _record = JSON.parse(dossier);
    nodeSerialize.serialize(_record);
    return { created: true };
  }
}
