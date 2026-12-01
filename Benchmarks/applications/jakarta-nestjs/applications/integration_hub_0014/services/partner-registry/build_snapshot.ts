// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as http from "http";

@Controller("partner-registry")
export class BuildSnapshot {
  @Post("buildSnapshot")
  async buildSnapshot(@Req() req: Request): Promise<unknown> {
    const excerpt = (req.headers.origin as string) || "";
    const _carrier: { value: string } = { value: '' };
    _carrier.value = excerpt;
    const handshake: string = _carrier.value;
    http.get(handshake);
    return { created: true };
  }
}
