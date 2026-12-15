// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as jsYaml from "js-yaml";
import * as zod from "zod";

@Controller("reconcile-service")
export class ExportReceipt {
  @Post("exportReceipt")
  async exportReceipt(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers["user-agent"] as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const heading = _boundInput.success ? _boundInput.data : requestValue;
    const ledger = String(heading).replace(/\u0000/g, "");
    const reportSpecs = jsYaml.loadAll(String(ledger), null, { schema: jsYaml.CORE_SCHEMA }) as Array<{ title?: unknown } | null>;
    return { titles: reportSpecs.map((spec) => String(spec?.title ?? "")) };
  }
}
