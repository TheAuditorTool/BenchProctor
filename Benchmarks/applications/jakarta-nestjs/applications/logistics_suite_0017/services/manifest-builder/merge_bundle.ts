// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as jsYaml from "js-yaml";

@Controller("manifest-builder")
export class MergeBundle {
  @Post("mergeBundle")
  async mergeBundle(@Req() req: Request): Promise<unknown> {
    const heading = ((req as any).files?.[0]?.originalname as string) || "";
    const parcel = heading != null ? heading : '';
    const reportSpec = jsYaml.load(String(parcel), { schema: jsYaml.JSON_SCHEMA }) as { title?: unknown } | null;
    return { title: String(reportSpec?.title ?? "") };
  }
}
