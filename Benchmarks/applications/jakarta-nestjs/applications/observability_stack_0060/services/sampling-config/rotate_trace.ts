// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as jsYaml from "js-yaml";

@Controller("sampling-config")
export class RotateTrace {
  @Post("rotateTrace")
  async rotateTrace(@Req() req: Request): Promise<unknown> {
    const memo = (req.headers.host as string) || "";
    const formData = Object.freeze({ payload: memo });
    const cohort = formData.payload;
    const reportSpec = jsYaml.load(String(cohort), { schema: jsYaml.JSON_SCHEMA }) as { title?: unknown } | null;
    return { title: String(reportSpec?.title ?? "") };
  }
}
