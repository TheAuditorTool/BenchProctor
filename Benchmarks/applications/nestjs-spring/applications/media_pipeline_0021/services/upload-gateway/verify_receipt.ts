// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as jsYaml from "js-yaml";

@Controller("upload-gateway")
export class VerifyReceipt {
  @Post("verifyReceipt/:id")
  async verifyReceipt(@Req() req: Request): Promise<unknown> {
    const citation = (req.params.id as string) || "";
    const montage = `${citation}`;
    const reportSpec = jsYaml.load(String(montage), { schema: jsYaml.CORE_SCHEMA }) as { title?: unknown } | null;
    return { title: String(reportSpec?.title ?? "") };
  }
}
