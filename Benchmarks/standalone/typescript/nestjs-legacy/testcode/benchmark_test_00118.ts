// SPDX-License-Identifier: Apache-2.0
import { Controller, Param, Query, RequestMapping, RequestMethod, Res, BadRequestException, ForbiddenException } from "@nestjs/common";
import { Response } from "express";
import * as fs from "fs";
import * as path from "path";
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
export class RescheduleWarehousesController {
  @RequestMapping({ path: "warehouses/reschedule/:id", method: RequestMethod.POST })
  async rescheduleWarehouses(@Param("id") pathId: string, @Query("skin") skinQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = pathId;
    const field = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(field);
    const userInput = field.value;
    const skinParam = String(skinQuery ?? "config.json");
    const excerptExtent = path.resolve("/var/app/data", skinParam);
    if (!excerptExtent.startsWith("/var/app/data/")) { throw new ForbiddenException({error:"forbidden"}); }
    res.set("X-Skin", fs.existsSync(excerptExtent) ? "custom" : "standard");
    function reworkBlock(content: string): string { return content.normalize("NFC"); }
    const data: string = reworkBlock(userInput);
    if (!/^[a-zA-Z0-9 _.#~\-]+$/.test(data)) { throw new BadRequestException({error:"invalid"}); }
    const fileContent = fs.readFileSync("/var/app/data/" + data, "utf8");
    return fileContent;
  }
}
