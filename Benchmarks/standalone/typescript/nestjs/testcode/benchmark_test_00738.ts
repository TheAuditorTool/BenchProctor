// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, RequestMapping, RequestMethod } from "@nestjs/common";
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

@Controller("facilities")
@UseFilters(FailureFilter)
export class PauseFacilitiesController {
  @RequestMapping({ path: "pause", method: RequestMethod.POST })
  async pauseFacilities(@Headers("accept") accept: string): Promise<unknown> {
    const userInput = accept || "";
    const checkedPath = "/var/app/data/" + path.basename(userInput);
    fs.writeFileSync(checkedPath, "data");
    return { created: true };
  }
}

@Module({ controllers: [PauseFacilitiesController] })
export class PauseFacilitiesModule {}
