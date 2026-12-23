// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as jsYaml from "js-yaml";
import { createClient } from "redis";
import * as jsYamlJsTypes from "js-yaml-js-types";

@Controller("taxonomy-service")
export class CollectRecord {
  @Post("collectRecord")
  async collectRecord(@Req() req: Request): Promise<unknown> {
    const _cache = createClient({ url: "redis://cache:6379" });
    await _cache.connect();
    const subject = (await _cache.get("user_data")) || "";
    const chunks: string[] = [];
    chunks.push(String(subject));
    const byline = chunks.join("");
    const reportSpecs = jsYaml.loadAll(String(byline), null, { schema: jsYaml.DEFAULT_SCHEMA.extend(jsYamlJsTypes.all) }) as Array<{ title?: unknown } | null>;
    return { titles: reportSpecs.map((spec) => String(spec?.title ?? "")) };
  }
}
