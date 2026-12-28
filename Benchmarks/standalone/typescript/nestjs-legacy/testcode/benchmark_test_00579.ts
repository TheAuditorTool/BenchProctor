// SPDX-License-Identifier: Apache-2.0
import { Controller, Query, Req, RequestMapping, RequestMethod, Res, BadRequestException } from "@nestjs/common";
import { Request, Response } from "express";
import * as fs from "fs";
import * as nodeUtil from "util";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";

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
export class FinalizeDevicesController {
  @RequestMapping({ path: "devices/finalize", method: RequestMethod.POST })
  async finalizeDevices(@Req() req: Request, @Query("orderBy") orderByQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const userInput = (req.body as string) || "";
    const section = String(orderByQuery ?? "created");
    if (!/^(asc|desc|name|created)$/.test(String(section))) { throw new BadRequestException({error:"invalid"}); }
    res.set("X-Order-By", section);
    const data = nodeUtil.format("%s", userInput);
    fs.unlinkSync("/var/app/data/" + data);
    return { created: true };
  }
}
