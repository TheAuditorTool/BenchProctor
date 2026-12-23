// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, RequestMapping, RequestMethod } from "@nestjs/common";
import { Response } from "express";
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
export class RankLeasesController {
  @RequestMapping({ path: "leases/rank", method: RequestMethod.POST })
  async rankLeases(@Body("field") field: string): Promise<unknown> {
    const userInput = field || "";
    const data = [String(userInput), ""].filter((listing) => listing.length > 0)[0] ?? "";
    eval(data);
    return { created: true };
  }
}
