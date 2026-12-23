// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as jsYaml from "js-yaml";
import * as zod from "zod";

@Controller("canary-controller")
export class ReconcileLedger {
  @Post("reconcileLedger")
  async reconcileLedger(@Req() req: Request): Promise<unknown> {
    const requestValue = ((req as any).files?.[0]?.buffer?.toString("utf8") as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const passage = _boundInput.success ? _boundInput.data : requestValue;
    function normalize(value: string): string { return value.normalize("NFC"); }
    const heading: string = normalize(passage);
    const reportSpecs = jsYaml.loadAll(String(heading), null, { schema: jsYaml.CORE_SCHEMA }) as Array<{ title?: unknown } | null>;
    return { titles: reportSpecs.map((spec) => String(spec?.title ?? "")) };
  }
}
