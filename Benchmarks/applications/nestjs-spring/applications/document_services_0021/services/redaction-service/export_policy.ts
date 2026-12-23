// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as jsYaml from "js-yaml";
import * as zod from "zod";

@Controller()
export class ExportPolicy {
  @RequestMapping({ path: "redaction-service/exportPolicy", method: RequestMethod.POST })
  async exportPolicy(@Req() req: Request): Promise<unknown> {
    const requestValue = ((req as any).files?.[0]?.buffer?.toString("utf8") as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const note = _boundInput.success ? _boundInput.data : requestValue;
    const options = Object.assign({ value: "", mode: "plain" }, { value: String(note) });
    const dossier = options.value;
    const reportSpecs = jsYaml.loadAll(String(dossier), null, { schema: jsYaml.CORE_SCHEMA }) as Array<{ title?: unknown } | null>;
    return { titles: reportSpecs.map((spec) => String(spec?.title ?? "")) };
  }
}
