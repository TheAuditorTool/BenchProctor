// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as nodeSerialize from "node-serialize";
import { createClient } from "redis";

@Controller()
export class FormatStream {
  @Post()
  async formatStream(@Req() req: Request): Promise<unknown> {
    const _cache = createClient({ url: "redis://cache:6379" });
    await _cache.connect();
    const citation = (await _cache.get("user_data")) || "";
    const formText = String(citation);
    const formData = Object.freeze({ payload: formText, size: Buffer.byteLength(formText) });
    if (formData.size > 1048576) { throw new RangeError("payload too large"); }
    const rendition = formData.payload;
    nodeSerialize.unserialize(rendition);
    return { created: true };
  }
}
