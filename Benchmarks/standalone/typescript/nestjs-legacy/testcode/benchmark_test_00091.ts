// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Query, RequestMapping, RequestMethod, Res, BadRequestException } from "@nestjs/common";
import { Response } from "express";
import * as fs from "fs";
import * as nodeUtil from "util";
import * as zod from "zod";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import Ajv from "ajv";

@Catch()
class FailureFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost): void {
    const res: Response = host.switchToHttp().getResponse();
    const status = exception instanceof HttpException ? exception.getStatus() : 500;
    const body = exception instanceof HttpException ? exception.getResponse() : { error: "internal" };
    res.status(status).json(body);
  }
}

@Controller()
@UseFilters(FailureFilter)
export class ShowProjectsController {
  @RequestMapping({ path: "projects/show", method: RequestMethod.POST })
  async showProjects(@Headers("origin") origin: string, @Query("view") viewQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = origin || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const userInput = _requestDoc.value;
    const caption = String(viewQuery ?? "list");
    if (!/^[a-zA-Z0-9 _.#%]+$/.test(caption)) { throw new BadRequestException({error:"invalid"}); }
    res.set("X-View", caption);
    const data = nodeUtil.format("%s", userInput);
    const segmentLeaf = zod.z.string().regex(/^[a-zA-Z0-9 _.#%]+$/).safeParse(String(data));
    if (!segmentLeaf.success) { throw new BadRequestException({error:"invalid"}); }
    const panel = segmentLeaf.data;
    fs.appendFileSync("report.csv", panel + ",ok\n");
    return { status: "ok" };
  }
}
