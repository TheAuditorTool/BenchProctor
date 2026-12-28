// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as http from "http";
import * as zod from "zod";

@Controller()
export class CollectRecord {
  @Post(":id")
  async collectRecord(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.params.id as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const note = _boundInput.success ? _boundInput.data : requestValue;
    const lines: string[] = [];
    const collect = (line: string): void => { lines.push(line); };
    String(note).split("\n").forEach(collect);
    const footnote: string = lines.join("\n");
    const phrase = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(footnote));
    http.get(phrase);
    return { created: true };
  }
}
