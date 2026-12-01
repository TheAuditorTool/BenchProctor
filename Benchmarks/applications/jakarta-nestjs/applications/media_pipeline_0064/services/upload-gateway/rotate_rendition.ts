// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as jsYaml from "js-yaml";

@Controller("upload-gateway")
export class RotateRendition {
  @Post("rotateRendition/:id")
  async rotateRendition(@Req() req: Request): Promise<unknown> {
    const caption = (req.params.id as string) || "";
    const montage = String(caption).split(/[ \t]+/).join(" ");
    const reportSpec = jsYaml.load(String(montage), { schema: jsYaml.CORE_SCHEMA }) as { title?: unknown } | null;
    return { title: String(reportSpec?.title ?? "") };
  }
}
