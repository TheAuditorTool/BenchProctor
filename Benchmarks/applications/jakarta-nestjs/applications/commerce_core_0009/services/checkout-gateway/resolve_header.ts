// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as jsYaml from "js-yaml";

@Controller("checkout-gateway")
export class ResolveHeader {
  @Post("resolveHeader")
  async resolveHeader(@Req() req: Request): Promise<unknown> {
    const paragraph = (req.body as string) || "";
    const formData = Object.freeze({ payload: paragraph });
    const backorder = formData.payload;
    const reportSpec = jsYaml.load(String(backorder), { schema: jsYaml.CORE_SCHEMA }) as { title?: unknown } | null;
    return { title: String(reportSpec?.title ?? "") };
  }
}
