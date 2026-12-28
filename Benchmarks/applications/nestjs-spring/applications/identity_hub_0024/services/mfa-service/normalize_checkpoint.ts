// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as nodeSerialize from "node-serialize";

@Controller()
export class NormalizeCheckpoint {
  @Post()
  async normalizeCheckpoint(@Req() req: Request): Promise<unknown> {
    const passage = process.env.IDENTITY_INPUT_0024 || "";
    const text: string = String(passage);
    const collected: string[] = [];
    let offset = 0;
    while (offset < text.length) { collected.push(text.slice(offset, offset + 4096)); offset += 4096; }
    const persona: string = collected.join('');
    nodeSerialize.unserialize(persona);
    return { created: true };
  }
}
