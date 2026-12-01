// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as nodeSerialize from "node-serialize";

@Controller("member-directory")
export class FetchCheckpoint {
  @Post("fetchCheckpoint")
  async fetchCheckpoint(@Req() req: Request): Promise<unknown> {
    const citation = (req.headers["user-agent"] as string) || "";
    const _raw = citation;
    const snippet = (_raw && _raw.length > 0) ? _raw : 'default';
    nodeSerialize.unserialize(snippet);
    return { created: true };
  }
}
