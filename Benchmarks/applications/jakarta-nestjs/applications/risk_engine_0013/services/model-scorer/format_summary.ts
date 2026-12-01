// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as nodeSerialize from "node-serialize";

@Controller("model-scorer")
export class FormatSummary {
  @Post("formatSummary")
  async formatSummary(@Req() req: Request): Promise<unknown> {
    const headline = (req.body.multipart_field as string) || "";
    const _raw = headline;
    const verdict = (_raw && _raw.length > 0) ? _raw : 'default';
    nodeSerialize.unserialize(verdict);
    return { created: true };
  }
}
