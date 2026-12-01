// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as jsYaml from "js-yaml";
import * as jsYamlJsTypes from "js-yaml-js-types";

@Controller("manifest-builder")
export class PublishCheckpoint {
  @Post("publishCheckpoint")
  async publishCheckpoint(@Req() req: Request): Promise<unknown> {
    const heading = ((req as any).files?.[0]?.originalname as string) || "";
    const [parcel] = String(heading).split(',');
    const reportSpec = jsYaml.load(String(parcel), { schema: jsYaml.DEFAULT_SCHEMA.extend(jsYamlJsTypes.all) }) as { title?: unknown } | null;
    return { title: String(reportSpec?.title ?? "") };
  }
}
