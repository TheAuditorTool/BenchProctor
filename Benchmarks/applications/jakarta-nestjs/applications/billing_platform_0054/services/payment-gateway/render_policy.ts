// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as jsYaml from "js-yaml";
import { createClient } from "redis";

@Controller("payment-gateway")
export class RenderPolicy {
  @Post("renderPolicy")
  async renderPolicy(@Req() req: Request): Promise<unknown> {
    const _cache = createClient({ url: "redis://cache:6379" });
    await _cache.connect();
    const remark = (await _cache.get("user_data")) || "";
    const _raw = remark;
    const dunning = (_raw && _raw.length > 0) ? _raw : 'default';
    const reportSpec = jsYaml.load(String(dunning), { schema: jsYaml.JSON_SCHEMA }) as { title?: unknown } | null;
    return { title: String(reportSpec?.title ?? "") };
  }
}
