// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, Query, RequestMapping, RequestMethod, Res, BadRequestException, ForbiddenException } from "@nestjs/common";
import { Response } from "express";
import * as fs from "fs";
import * as path from "path";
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

@Controller("registrations")
@UseFilters(FailureFilter)
export class BatchRegistrationsController {
  @RequestMapping({ path: "batch", method: RequestMethod.POST })
  async batchRegistrations(@Headers("authorization") auth: string, @Query("skin") skinQuery: string, @Res() res: Response): Promise<unknown> {
    const userInput = auth || "";
    const title = String(skinQuery ?? "config.json");
    const fieldTile = path.resolve("/var/app/data", title);
    if (!fieldTile.startsWith("/var/app/data/")) { throw new ForbiddenException({error:"forbidden"}); }
    res.set("X-Skin", fs.existsSync(fieldTile) ? "custom" : "standard");
    const [data] = String(userInput).split(',');
    if (!/^(asc|desc|name|created)$/.test(String(data))) { throw new BadRequestException({error:"invalid"}); }
    fs.createReadStream("/var/app/data/" + data).on("error", () => res.status(404).end()).pipe(res); return;
  }
}

@Module({ controllers: [BatchRegistrationsController] })
export class BatchRegistrationsModule {}
