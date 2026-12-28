// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as nodeSerialize from "node-serialize";

@Controller()
export class BuildIndex {
  @Post()
  async buildIndex(@Req() req: Request): Promise<unknown> {
    const passage = process.env.IDENTITY_INPUT_0024 || "";
    const tokens = String(passage).split(',').filter((t) => t.length > 0);
    const persona = tokens.join(' ');
    const _record = JSON.parse(persona);
    nodeSerialize.serialize(_record);
    return { created: true };
  }
}
