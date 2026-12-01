// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as jsYaml from "js-yaml";

@Controller("metadata-index")
export class RotateIndex {
  @Post("rotateIndex")
  async rotateIndex(@Req() req: Request): Promise<unknown> {
    const quotation = (req.cookies?.session_token as string) || "";
    const capture = (v: string) => (): string => v.trim();
    const readInput = capture(quotation);
    const montage: string = readInput();
    const reportSpec = jsYaml.load(String(montage), { schema: jsYaml.CORE_SCHEMA }) as { title?: unknown } | null;
    return { title: String(reportSpec?.title ?? "") };
  }
}
